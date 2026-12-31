/**
 * @jest-environment jsdom
 */

import '@testing-library/jest-dom';
import '@testing-library/react';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import App from '../App';

describe('renders the app', () => {
  // mocks the fetch API used on the stats page and the about page.
  const jsonMock = jest.fn(() => Promise.resolve({}));
  const textMock = jest.fn(() => Promise.resolve(''));
  global.fetch = jest.fn(() => Promise.resolve({
    json: jsonMock,
    text: textMock,
  }));
  // mocks the scrollTo API used when navigating to a new page.
  window.scrollTo = jest.fn();

  let container;

  beforeEach(async () => {
    window.history.replaceState(null, '', '/');
    container = document.createElement('div');
    document.body.appendChild(container);
    await act(async () => {
      await ReactDOM.createRoot(container).render(<App />);
    });
  });

  afterEach(() => {
    document.body.removeChild(container);
    container = null;
    jest.clearAllMocks();
  });

  it('should render the app', async () => {
    expect(document.body).toBeInTheDocument();
  });

  it('should render the title', async () => {
    expect(document.title).toBe('Zane Lee');
  });

  it('shows selected papers and can expand the list', async () => {
    const list = () => document.querySelectorAll('#publications article');
    const selected = list().length;
    expect(selected).toBeGreaterThan(0);
    const all = document.querySelector('#publications .filters button:nth-child(2)');
    await act(async () => { all.click(); });
    expect(all).toHaveAttribute('aria-pressed', 'true');
    expect(list().length).toBeGreaterThanOrEqual(selected);
    expect(list()).toHaveLength(Number(all.querySelector('span').textContent));
  });

  it('can navigate to /about', async () => {
    expect.assertions(7);
    const aboutLink = document.querySelector(
      '.z-archive > a:nth-child(1)',
    );
    expect(aboutLink).toBeInTheDocument();
    await act(async () => {
      await aboutLink.click();
    });
    expect(document.title).toContain('About |');
    expect(window.location.pathname).toBe('/about');
    expect(window.scrollTo).toHaveBeenNthCalledWith(1, 0, 0);
    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(jsonMock).toHaveBeenCalledTimes(0);
    expect(textMock).toHaveBeenCalledTimes(1);
  });

  it('can navigate to /publications', async () => {
    expect.assertions(3);
    const publicationsLink = document.querySelector(
      '.z-archive > a:nth-child(2)',
    );
    expect(publicationsLink).toBeInTheDocument();
    await act(async () => {
      await publicationsLink.click();
    });
    expect(document.title).toContain('Publications |');
    expect(window.location.pathname).toBe('/publications');
  });

  it('can navigate to /honors', async () => {
    expect.assertions(3);
    const honorsLink = document.querySelector(
      '.z-archive > a:nth-child(3)',
    );
    expect(honorsLink).toBeInTheDocument();
    await act(async () => {
      await honorsLink.click();
    });
    expect(document.title).toContain('Honors & Awards |');
    expect(window.location.pathname).toBe('/honors');
  });

  it('can navigate to /contact', async () => {
    expect.assertions(3);
    const contactLink = document.querySelector(
      '.z-archive > a:nth-child(4)',
    );
    expect(contactLink).toBeInTheDocument();
    await act(async () => {
      await contactLink.click();
    });
    expect(document.title).toContain('Contact |');
    expect(window.location.pathname).toBe('/contact');
  });
});
