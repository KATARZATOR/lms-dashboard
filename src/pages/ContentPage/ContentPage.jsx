import { useState } from 'react';
import { Eye } from 'lucide-react';
import { useGetPostsQuery } from '../../api/postsApi';
import { useGetUsersQuery } from '../../api/usersApi';
import Filters from '../../components/Filters/Filters';
import Pagination from '../../components/Pagination/Pagination';
import './ContentPage.css';

const tabs = ['Courses', 'Lectures', 'Quizzes'];

function CourseCard({ course }) {
  return (
    <article className="content-page__card">
      <div className="content-page__course">
        <div className="content-page__icon">
          <Eye size={26} strokeWidth={1.8} />
        </div>

        <div className="content-page__course-info">
          <h2 className="content-page__course-title" title={course.title}>
            {course.title}
          </h2>

          <span className="content-page__course-type">Course material</span>
        </div>
      </div>

      <div className="content-page__stat">
        <span>Category</span>
        <strong>{course.category}</strong>
      </div>

      <div className="content-page__stat">
        <span>Views</span>
        <strong>{course.views}</strong>
      </div>

      <div className="content-page__stat">
        <span>Likes</span>
        <strong>{course.likes}</strong>
      </div>

      <div className="content-page__participants">
        <div className="content-page__participant" aria-hidden="true">
          {course.authorInitials}
        </div>

        <div className="content-page__stat content-page__author">
          <span>Author</span>
          <strong title={course.author}>{course.author}</strong>
        </div>
      </div>
    </article>
  );
}

function ContentPage() {
  const [activeTab, setActiveTab] = useState('Courses');
  const [filters, setFilters] = useState({ search: '', filter: '' });
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(50);

  const {
    data: postsData,
    isLoading: isPostsLoading,
    isFetching: isPostsFetching,
    isError: isPostsError,
    refetch: refetchPosts,
  } = useGetPostsQuery();

  const {
    data: usersData,
    isLoading: isUsersLoading,
    isFetching: isUsersFetching,
    isError: isUsersError,
    refetch: refetchUsers,
  } = useGetUsersQuery();

  const isLoading = isPostsLoading || isUsersLoading;
  const isFetching = isPostsFetching || isUsersFetching;
  const isError = isPostsError || isUsersError;

  const usersById = new Map(
    (usersData?.users ?? []).map((user) => [user.id, user])
  );

  const courses = (postsData?.posts ?? []).map((post) => {
    const author = usersById.get(post.userId);

    return {
      id: post.id,
      title: post.title,
      category: post.tags?.[0] || 'Uncategorized',
      views: post.views,
      likes: post.reactions.likes,
      author: author
        ? `${author.firstName} ${author.lastName}`
        : 'Unknown author',
      authorInitials: author
        ? `${author.firstName[0]}${author.lastName[0]}`
        : '?',
    };
  });

  const authors = [...new Set(courses.map((course) => course.author))].sort();

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title
      .toLowerCase()
      .includes(filters.search.toLowerCase());

    const matchesAuthor = !filters.filter || course.author === filters.filter;

    return matchesSearch && matchesAuthor;
  });

  const visibleCourses = filteredCourses.slice(
    (page - 1) * limit,
    page * limit
  );

  function handleApply(values) {
    setFilters(values);
    setPage(1);
  }

  function handleReset() {
    setFilters({ search: '', filter: '' });
    setPage(1);
  }

  function handleLimitChange(value) {
    setLimit(value);
    setPage(1);
  }

  function handleRetry() {
    if (isPostsError) {
      refetchPosts();
    }

    if (isUsersError) {
      refetchUsers();
    }
  }

  return (
    <section className="content-page">
      <div className="content-page__panel">
        <div className="content-page__tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`content-page__tab ${
                activeTab === tab ? 'content-page__tab--active' : ''
              }`}
              aria-pressed={activeTab === tab}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'Courses' ? (
          isLoading ? (
            <div className="content-page__status" role="status">
              Loading courses...
            </div>
          ) : isError ? (
            <div className="content-page__status">
              <p role="alert">Failed to load courses.</p>

              <button
                type="button"
                className="content-page__retry"
                onClick={handleRetry}
                disabled={isFetching}
              >
                Try again
              </button>
            </div>
          ) : (
            <>
              <div
                className="content-page__body"
                aria-busy={isFetching}
              >
                <Filters
                  placeholder="Course name"
                  filterLabel="Author"
                  options={authors}
                  onApply={handleApply}
                  onReset={handleReset}
                />

                <p className="content-page__count">
                  {filteredCourses.length} courses found
                </p>

                <div className="content-page__list">
                  {visibleCourses.map((course) => (
                    <CourseCard key={course.id} course={course} />
                  ))}

                  {visibleCourses.length === 0 && (
                    <p className="content-page__empty">
                      No courses found
                    </p>
                  )}
                </div>
              </div>

              <Pagination
                page={page}
                total={filteredCourses.length}
                limit={limit}
                onPageChange={setPage}
                onLimitChange={handleLimitChange}
              />
            </>
          )
        ) : (
          <div className="content-page__placeholder">
            <h2>{activeTab}</h2>
            <p>This section is coming soon.</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default ContentPage;