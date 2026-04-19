import React from "react";

function ShopFltering({ filters, filterstate, setfilterstate, clearfilters }) {
  return (
    <div className="space-y-5 flex-shrink-0">
      <h3>Filters</h3>
      {/*catgorey */}
      <div className="flex flex-col space-y-2">
        <h4 className="font-medium text-lg "> Catgorey</h4>
        <hr />
        {filters.Categories.map((catgorey) => (
          <label key={catgorey} className="capitalize cursor-pointer">
            <input
              type="radio"
              name="category"
              id="category"
              value={catgorey}
              checked={filterstate.Category === catgorey}
              onChange={(e) =>
                setfilterstate({ ...filterstate, Category: e.target.value })
              }
            />
            <span className="ml-1"> {catgorey}</span>
          </label>
        ))}
      </div>

      {/*color */}
      <div className="flex flex-col space-y-2">
        <h4 className="font-medium text-lg "> Catgorey</h4>
        <hr />
        {filters.Colors.map((color) => (
          <label key={color} className="capitalize cursor-pointer">
            <input
              type="radio"
              name="color"
              id="color"
              value={color}
              checked={filterstate.Color === color}
              onChange={(e) =>
                setfilterstate({ ...filterstate, Color: e.target.value })
              }
            />
            <span className="ml-1"> {color}</span>
          </label>
        ))}
      </div>

      {/*price */}
      <div className="flex flex-col space-y-2">
        <h4 className="font-medium text-lg "> Price Range</h4>
        <hr />
        {filters.priceRange.map((range) => (
          <label key={range.Label} className="capitalize cursor-pointer">
            <input
              type="radio"
              name="priceRange"
              id="priceRange"
              value={`${range.min} - ${range.max}`}
              checked={filterstate.priceRange === `${range.min} - ${range.max}`}
              onChange={(e) =>
                setfilterstate({ ...filterstate, priceRange: e.target.value })
              }
            />
            <span className="ml-1"> {range.Label}</span>
          </label>
        ))}
      </div>

      {/*clearButton */}

      <button className="bg-primary py-1 px-4 text-white rounded" onClick={clearfilters}>Clear All Filter</button>
    </div>
  );
}

export default ShopFltering;
