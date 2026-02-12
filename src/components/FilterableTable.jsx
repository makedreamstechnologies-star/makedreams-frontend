import React, { memo, useMemo, useState } from "react";

const FilterableTable = ({
  data = [],
  columns = [],
  defaultItemsPerPage = 10,
  defaultSortKey = "",
  actions=[],
  scopedColumns,
  expandableRow
  // expandableRow = () => null
}) => {

  const [itemsPerPage, setItemsPerPage] = useState(defaultItemsPerPage || 10);
  const [expandedRows, setExpandedRows] = useState([]);
  const [filters, setFilters] = useState(
    columns.reduce((acc, col) => ({ ...acc, [col.key]: "" }), {})
  );
  const [sortConfig, setSortConfig] = useState({
    key: defaultSortKey,
    direction: "asc",
  });
  const [currentPage, setCurrentPage] = useState(1);

  // Handle column filter change
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1); // reset to first page when filter changes
  };

  // Sorting logic
  const sortedData = useMemo(() => {
    let sorted = [...data];
    if (sortConfig.key) {
      // sorted.sort((a, b) => {
      //   if (a[sortConfig.key] < b[sortConfig.key])
      //     return sortConfig.direction === "asc" ? -1 : 1;
      //   if (a[sortConfig.key] > b[sortConfig.key])
      //     return sortConfig.direction === "asc" ? 1 : -1;
      //   return 0;
      // });
      if (sortConfig.key === "_index") {
        // Sort by original position in the array
        sorted.sort((a, b) => {
          const indexA = data.indexOf(a);
          const indexB = data.indexOf(b);
          return sortConfig.direction === "asc"
            ? indexA - indexB
            : indexB - indexA;
        });
      } else {
        // Normal field sorting
        sorted.sort((a, b) => {
          if (a[sortConfig.key] < b[sortConfig.key])
            return sortConfig.direction === "asc" ? -1 : 1;
          if (a[sortConfig.key] > b[sortConfig.key])
            return sortConfig.direction === "asc" ? 1 : -1;
          return 0;
        });
      }
    }
    return sorted;
  }, [data, sortConfig]);

  // Filtering logic
  // const filteredData = useMemo(() => {
  //   return data.filter((item) =>
  //     Object.keys(filters).every((key) =>
  //       item[key]
  //         ?.toString()
  //         .toLowerCase()
  //         .includes(filters[key].toLowerCase())
  //     )
  //   );
  // }, [data, filters]);

  const filteredData = useMemo(() => {
    return sortedData.filter((item) =>
      Object.keys(filters).every((key) =>
        item[key]
          ?.toString()
          .toLowerCase()
          .includes(filters[key].toLowerCase())
      )
    );
  }, [sortedData, filters]);

  // Pagination logic
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const toggleRow = (id) => {
    setExpandedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
  };

  // Handle sorting when header clicked
  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  return (
    <>
      <div className="table-responsive">
        <table className="table table-bordered table-hover">
          <thead>
            <tr>
              {expandableRow && <th>#</th>}
              <th 
                style={{ cursor: "pointer" }}
                onClick={() => handleSort("_index")}
              >Index</th>
              {columns.map((col) => (
                <th
                  key={col.key}
                  style={{ cursor: "pointer" }}
                  onClick={() => handleSort(col.key)}
                >
                  {col.label}{" "}
                  {sortConfig.key === col.key
                    ? sortConfig.direction === "asc"
                      ? "▲"
                      : "▼"
                    : ""}
                </th>
              ))}
              {actions.length > 0 && <th>Actions</th>}
            </tr>

            {/* Filter Row */}
            <tr>
              {expandableRow && <th></th>}
              <th></th>
              {columns.map((col) => {
                if (col.filter !== false) {
                  return (
                    <th key={col.key}>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        name="filters"
                        placeholder={`Filter ${col.label}`}
                        value={filters[col.key]}
                        onChange={(e) =>
                          handleFilterChange(col.key, e.target.value)
                        }
                      />
                    </th>
                  )
                } else {
                  return (
                    <th key={col.key}></th>
                  )
                }
              })}
              {actions.length > 0 && <th></th>}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((row, index) => {
                return (
                  <React.Fragment key={index}>
                    <tr>
                      {expandableRow &&
                        <td onClick={() => toggleRow(row._id)} style={{ cursor: "pointer" }}>
                          {expandedRows.includes(row._id) ? "⌄" : ">"}
                        </td>
                      }
                      <td>{(currentPage - 1)* itemsPerPage + index + 1}</td>
                      {columns.map((col) => {
                        if (scopedColumns && scopedColumns[col.key]) {
                          return scopedColumns[col.key](row, index);
                        }
                        return <td key={col.key} className={col?.className}>{row[col.key]}</td>
                      })}
                      {actions.length > 0 && (
                        <td>
                          <div className="d-flex justify-content-start">
                            {actions.map((action, i) => (
                              <button
                                key={i}
                                className={`btn btn-sm m-2 ms-0 ${action.className || "btn-primary"}`}
                                onClick={() => action.onClick(row)}
                              >
                                {action.label}
                              </button>
                            ))}
                          </div>
                        </td>
                      )}
                    </tr>
                    {expandedRows.includes(row._id) && expandableRow && (
                        <tr className="bg-light">
                          <td colSpan="10">
                            <div className="overflow-auto p-3 border rounded bg-white" style={{ maxHeight: "400px" }}>
                              {expandableRow(row)}
                            </div>
                          </td>
                        </tr>
                      )
                    }
                  </React.Fragment>
                )
              })
            ) : (
              <tr>
                <td colSpan="10" className="text-center text-muted">
                  No data found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="d-flex justify-content-lg-between justify-content-md-between flex-lg-row flex-md-row flex-sm-column flex-column">
        {totalPages > 1 && (
          <ul
            className="pagination pagination-primary d-flex flex-row align-items-center"
            // className="pagination pagination-primary d-flex flex-row align-items-center gap-2 border bg-white"
            style={{
              flexWrap: "nowrap",
              overflowX: "auto",
            }}
          >
            {/* Previous button */}
            <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
              <button
                // className="btn btn-sm btn-secondary"
                disabled={currentPage === 1}
                className="page-link border-0 px-3 py-2 rounded-start text-body-secondary"
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              >
                Prev
              </button>
            </li>

            {/* Page numbers */}
            {Array.from({ length: totalPages }, (_, i) => (
              <li
                key={i}
                className={`${currentPage === i + 1 ? "active" : ""}`}
              >
                <button
                  className={`page-link border-0 px-3 py-2 rounded ${
                    currentPage === i + 1
                      ? "bg-secondary text-white shadow-sm"
                      : "bg-light text-dark hover:bg-secondary-subtle"
                      // ? "bg-primary text-white shadow-sm"
                      // : "bg-light text-dark hover:bg-primary-subtle"
                  }`}
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </button>
              </li>
            ))}

            {/* Next button */}
            <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
              <button
                // className="btn btn-sm btn-secondary"
                className="page-link border-0 px-3 py-2 rounded-end text-body-secondary"
                disabled={currentPage === totalPages}
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
              >
                Next
              </button>
            </li>
          </ul>
        )}
        <div className="d-flex align-items-center gap-2">
          <label className="form-label mb-0" htmlFor="items-per-page">Items per page:</label>
          <select
            className="form-select form-select-sm"
            id="items-per-page"
            name="items-per-page"
            style={{ width: "auto" }}
            value={itemsPerPage}
            onChange={(e) => {
              setItemsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
          </select>
        </div>
      </div>
        {/* <span>
          Page {currentPage} of {totalPages}
        </span>
        <div>
          <button
            className="btn btn-sm btn-secondary me-2"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            Prev
          </button>
          <button
            className="btn btn-sm btn-secondary"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            Next
          </button>
        </div> */}
    </>
  );
};

export default memo(FilterableTable);