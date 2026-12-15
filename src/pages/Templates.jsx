
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  Star,
  Eye,
} from "lucide-react";
import "../styles/templates.css";

const templates = [
  {
    id: "abou-tial",
    name: "Aboutial",
    description: "A simple and modern content about page template.",
    price: 0,
    rating: 4.5,
    tags: ["Portfolio", "About Page"],
    date: 9,
    theme: "preview-blue",
  },
  {
    id: "mary-ui",
    name: "Mary UI Starter Kit",
    description: "A clean and minimal dashboard starter kit.",
    price: 599,
    rating: 5,
    tags: ["Dashboard", "SaaS"],
    date: 8,
    theme: "preview-gray",
  },
  {
    id: "bloomfolio",
    name: "Bloomfolio",
    description: "A creative portfolio for designers and developers.",
    price: 0,
    rating: 4,
    tags: ["Portfolio", "About Page"],
    date: 7,
    theme: "preview-orange",
  },
  {
    id: "nova-landing",
    name: "Nova Landing",
    description: "A modern landing page for startups and products.",
    price: 399,
    rating: 4.5,
    tags: ["Landing Page", "Modern"],
    date: 6,
    theme: "preview-purple",
  },
  {
    id: "pixel-dashboard",
    name: "Pixel Dashboard",
    description: "A responsive admin dashboard interface.",
    price: 799,
    rating: 5,
    tags: ["Dashboard", "Modern"],
    date: 5,
    theme: "preview-green",
  },
  {
    id: "studio-portfolio",
    name: "Studio Portfolio",
    description: "A stylish portfolio for creative professionals.",
    price: 0,
    rating: 4,
    tags: ["Portfolio", "Landing Page"],
    date: 4,
    theme: "preview-pink",
  },
  {
    id: "docs-space",
    name: "Docs Space",
    description: "A simple documentation and knowledge base layout.",
    price: 299,
    rating: 4.5,
    tags: ["Documentation", "Knowledge Base"],
    date: 3,
    theme: "preview-blue",
  },
  {
    id: "laravel-kit",
    name: "Laravel Starter",
    description: "A starter interface for Laravel projects.",
    price: 499,
    rating: 4,
    tags: ["Laravel Starter Kit", "Dashboard"],
    date: 2,
    theme: "preview-gray",
  },
  {
    id: "launchpad",
    name: "Launchpad",
    description: "A SaaS landing page designed to convert visitors.",
    price: 0,
    rating: 5,
    tags: ["SaaS", "Landing Page"],
    date: 1,
    theme: "preview-purple",
  },
];

const categories = [
  "About Page",
  "Dashboard",
  "Documentation",
  "Knowledge Base",
  "Landing Page",
  "Laravel Starter Kit",
  "Modern",
  "Portfolio",
  "Projects",
  "SaaS",
];

function TemplatePreview({ theme }) {
  return (
    <div className={`template-preview ${theme}`}>
      <div className="mock-browser">
        <div className="mock-dots">
          <span />
          <span />
          <span />
        </div>
        <div className="mock-content">
          <div className="mock-sidebar">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="mock-main">
            <div className="mock-heading" />
            <div className="mock-lines">
              <i />
              <i />
            </div>
            <div className="mock-panels">
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TemplateCard({ template }) {
  return (
    <article className="template-card">
      <Link
        to={`/templates/${template.id}`}
        className="template-image-link"
      >
        <TemplatePreview theme={template.theme} />
        <span className="preview-overlay">
          <Eye size={17} />
          Preview Template
        </span>
      </Link>

      <div className="template-info">
        <div className="template-title-row">
          <h3>{template.name}</h3>
          <span className={template.price === 0 ? "free-price" : "paid-price"}>
            {template.price === 0
              ? "Free"
              : `₱${template.price.toLocaleString("en-PH")}`}
          </span>
        </div>

        <p>{template.description}</p>

        <div className="template-rating">
          <span>
            <Star size={15} fill="currentColor" />
            {template.rating.toFixed(1)}
          </span>
        </div>

        <div className="template-tags">
          {template.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <Link
          to={`/templates/${template.id}`}
          className="details-button"
        >
          View Details
        </Link>
        <Link
          to={`/editor/${template.id}`}
          className="details-button"
          >
          Edit Template
        </Link>
      </div>
    </article>
  );
}

function Templates() {
  const [search, setSearch] = useState("");
  const [priceFilter, setPriceFilter] = useState("all");
  const [selectedTags, setSelectedTags] = useState([]);
  const [sort, setSort] = useState("newest");

  const filteredTemplates = useMemo(() => {
    let result = templates.filter((template) => {
      const matchesSearch =
        template.name.toLowerCase().includes(search.toLowerCase()) ||
        template.description.toLowerCase().includes(search.toLowerCase()) ||
        template.tags.some((tag) =>
          tag.toLowerCase().includes(search.toLowerCase())
        );

      const matchesPrice =
        priceFilter === "all" ||
        (priceFilter === "free" && template.price === 0) ||
        (priceFilter === "paid" && template.price > 0);

      const matchesTags =
        selectedTags.length === 0 ||
        selectedTags.every((tag) => template.tags.includes(tag));

      return matchesSearch && matchesPrice && matchesTags;
    });

    result = [...result].sort((a, b) => {
      if (sort === "newest") return b.date - a.date;
      if (sort === "oldest") return a.date - b.date;
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return 0;
    });

    return result;
  }, [search, priceFilter, selectedTags, sort]);

  function toggleTag(tag) {
    setSelectedTags((current) =>
      current.includes(tag)
        ? current.filter((item) => item !== tag)
        : [...current, tag]
    );
  }

  return (
    <main className="templates-page">
      <section className="templates-hero">
        <div className="templates-hero-content">
          <span className="section-eyebrow">
            DISCOVER YOUR NEXT CREATIVE IDEA
          </span>
          <h1>Explore Templates</h1>
          <p>
            Browse our collection of beautiful, modern, and
            customizable website templates.
          </p>
        </div>
      </section>

      <section className="catalog-container">
        <aside className="filter-sidebar">
          <div className="filter-heading">
            <SlidersHorizontal size={18} />
            <h2>Filters</h2>
          </div>

          <div className="filter-group">
            <h3>Price</h3>

            {[
              ["all", "All Templates"],
              ["free", "Free Only"],
              ["paid", "Paid Only"],
            ].map(([value, label]) => (
              <label className="filter-option" key={value}>
                <input
                  type="radio"
                  name="price"
                  value={value}
                  checked={priceFilter === value}
                  onChange={() => setPriceFilter(value)}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>

          <div className="filter-group">
            <h3>Categories</h3>

            {categories.map((tag) => (
              <label className="filter-option" key={tag}>
                <input
                  type="checkbox"
                  checked={selectedTags.includes(tag)}
                  onChange={() => toggleTag(tag)}
                />
                <span>{tag}</span>
                <small>
                  {templates.filter((item) => item.tags.includes(tag)).length}
                </small>
              </label>
            ))}
          </div>

          <button
            className="clear-filters"
            onClick={() => {
              setPriceFilter("all");
              setSelectedTags([]);
              setSearch("");
            }}
          >
            Clear all filters
          </button>
        </aside>

        <div className="catalog-content">
          <div className="catalog-toolbar">
            <div className="catalog-count">
              <strong>{filteredTemplates.length}</strong> templates found
            </div>

            <div className="catalog-controls">
              <div className="catalog-search">
                <Search size={17} />
                <input
                  type="search"
                  placeholder="Search templates..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>

              <div className="catalog-sort">
                <ArrowUpDown size={16} />
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  aria-label="Sort templates"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>
          </div>

          {filteredTemplates.length > 0 ? (
            <div className="templates-grid">
              {filteredTemplates.map((template) => (
                <TemplateCard key={template.id} template={template} />
              ))}
            </div>
          ) : (
            <div className="empty-results">
              <Search size={35} />
              <h3>No templates found</h3>
              <p>Try another search or adjust your filters.</p>
              <button
                onClick={() => {
                  setSearch("");
                  setPriceFilter("all");
                  setSelectedTags([]);
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Templates;
