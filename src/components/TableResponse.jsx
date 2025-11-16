import React from 'react';

function TableResponse({ table }) {
  if (!table) return null;

  return (
    <table className="response-table">
      <thead>
        <tr>
          {table.columns.map((c) => <th key={c}>{c}</th>)}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((r, i) => (
          <tr key={i}>
            {table.columns.map((c) => <td key={c}>{r[c]}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TableResponse;
