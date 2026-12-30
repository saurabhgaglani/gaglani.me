import { act, render, screen } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  window.history.replaceState(null, '', '/');
  window.scrollTo = jest.fn();
  HTMLElement.prototype.scrollIntoView = jest.fn();
});

test('renders the portfolio and a link to the PREFAIL blog article', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Saurabh Gaglani' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Blog' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Teaching a robot to predict failure/ })).toHaveAttribute('href', '#blog/prefail-mycobot');
});

test('supports direct article links and navigating back to the blog', () => {
  window.history.replaceState(null, '', '/#blog/prefail-mycobot');
  render(<App />);

  expect(screen.getByRole('heading', { level: 1, name: /Teaching a robot to predict failure/ })).toBeInTheDocument();
  expect(screen.getByTitle('myCobot 280 collaboration video')).toHaveAttribute('src', expect.stringContaining('BwEZXYk-cx4'));
  expect(screen.getByTitle('myCobot 280 project collaboration video')).toHaveAttribute('src', expect.stringContaining('aPKAyMz0q7w?start=83'));
  expect(screen.getByRole('link', { name: /Back to blog/ })).toHaveAttribute('href', '#blog');

  const resultsLink = screen.getByRole('link', { name: 'Experimental results' });
  act(() => {
    window.history.replaceState(null, '', resultsLink.getAttribute('href'));
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });
  expect(screen.getByRole('heading', { name: 'What the experiments showed' })).toBeInTheDocument();
  expect(HTMLElement.prototype.scrollIntoView).toHaveBeenCalled();

  act(() => {
    window.history.replaceState(null, '', '/#blog');
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });

  expect(screen.getByRole('heading', { name: 'Blog' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { level: 1, name: /Teaching a robot to predict failure/ })).not.toBeInTheDocument();
});
