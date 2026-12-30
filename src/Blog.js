import workspace from './assets/blog/prefail/mycobot-workspace.webp';

export const PREFAIL_POST = {
  href: '#blog/prefail-mycobot',
  title: 'Teaching a robot to predict failure with the myCobot 280',
  description: 'How I built PREFAIL, a learning-based feasibility predictor for language-guided manipulation, using Elephant Robotics’ desktop robot arm.',
  image: workspace,
  date: 'December 29, 2026',
  dateTime: '2026-12-29',
};

export default function Blog() {
  const { href, title, description, image, date, dateTime } = PREFAIL_POST;

  return (
    <section className="mb-16" aria-labelledby="blog-heading">
      <h2 id="blog-heading" className="text-2xl font-semibold mb-8">Blog</h2>
      <a href={href} className="group flex flex-col sm:flex-row gap-5 border border-gray-200 rounded p-4 hover:border-gray-400 dark:hover:border-gray-500 transition-colors">
        <img
          src={image}
          alt="myCobot 280 on the tabletop research workspace"
          width="880"
          height="980"
          loading="lazy"
          className="w-full h-48 sm:w-40 sm:h-auto sm:self-stretch object-cover object-center rounded"
        />
        <div className="flex-1 min-w-0">
          <p className="text-sm text-gray-500 mb-2"><time dateTime={dateTime}>{date}</time> · Robotics</p>
          <h3 className="text-xl font-semibold leading-snug mb-2">{title}</h3>
          <p className="text-gray-600 leading-relaxed mb-3">{description}</p>
          <span className="text-blue-600 dark:text-blue-400 text-sm group-hover:underline">Read article →</span>
        </div>
      </a>
      <span className="section-tail" />
    </section>
  );
}
