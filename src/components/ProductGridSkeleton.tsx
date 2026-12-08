export default function ProductGridSkeleton({ count = 8 }: { count?: number }) {
 return <div className="product-grid product-grid--loading" role="status" aria-label="Loading products">
  {Array.from({length:count},(_,index)=><article className="product-card-skeleton" key={index}>
   <div className="product-skeleton-image"><span/></div>
   <div className="product-skeleton-meta"><span/><i/></div>
   <div className="product-skeleton-submeta"><span/><b/></div>
  </article>)}
 </div>;
}
