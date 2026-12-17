import { useState } from 'react';
import { Eye } from 'lucide-react';
import Filters from '../../components/Filters/Filters';
import Pagination from '../../components/Pagination/Pagination';
import { courses } from '../../mocks/courses';
import './ContentPage.css';

const tabs = ['Courses', 'Lectures', 'Quizzes'];
const authors = [...new Set(courses.map((course) => course.author))];

function ContentPage() {
  const [activeTab, setActiveTab] = useState('Courses');
  const [filters, setFilters] = useState({ search: '', filter: '' });
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(50);

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(filters.search.toLowerCase());

    const matchesAuthor = !filters.filter || course.author === filters.filter;

    return matchesSearch && matchesAuthor;
  });

  const visibleCourses = filteredCourses.slice((page - 1) * limit, page * limit);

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
          <>
            <div className="content-page__body">
              <Filters
                placeholder="Course name"
                filterLabel="Author"
                options={authors}
                onApply={handleApply}
                onReset={handleReset}
              />

              <p className="content-page__count">{filteredCourses.length} courses found</p>

              <div className="content-page__list">
                {visibleCourses.map((course) => (
                  <article key={course.id} className="content-page__card">
                    <div className="content-page__course">
                      <div className="content-page__icon">
                        <Eye size={26} strokeWidth={1.8} />
                      </div>

                      <div className="content-page__course-info">
                        <h2 className="content-page__course-title" title={course.title}>
                          {course.title}
                        </h2>

                        <span className="content-page__course-type">Course</span>
                      </div>
                    </div>

                    <div className="content-page__stat">
                      <span>Category</span>
                      <strong>{course.category}</strong>
                    </div>

                    <div className="content-page__stat">
                      <span>Number of students</span>
                      <strong>{course.students}</strong>
                    </div>

                    <div className="content-page__stat">
                      <span>Passed education</span>
                      <strong>{course.passed}</strong>
                    </div>

                    <div className="content-page__participants">
                      {course.participants.map((participant, index) => (
                        <div key={`${course.id}-${index}`} className="content-page__participant">
                          {participant}
                        </div>
                      ))}

                      {course.extra > 0 && (
                        <div className="content-page__participant content-page__participant--more">
                          +{course.extra}
                        </div>
                      )}
                    </div>
                  </article>
                ))}

                {visibleCourses.length === 0 && (
                  <p className="content-page__empty">No courses found</p>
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
