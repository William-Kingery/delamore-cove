import { useCallback } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Popup from "../../components/Popup/Popup";
import suiteData from "../../data/suiteData";
import "./Suites.scss";

const Suites = () => {
  const { suiteSlug } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const selectedSuite = suiteData.find((suite) => suite.slug === suiteSlug);
  const openedFromSuiteList = state?.openedFromSuiteList === true;

  const openSuite = (suite) => {
    navigate(`/suites/${suite.slug}`, { state: { openedFromSuiteList: true } });
  };

  const closeSuite = useCallback(() => {
    if (openedFromSuiteList) {
      navigate(-1);
    } else {
      navigate("/suites", { replace: true });
    }
  }, [navigate, openedFromSuiteList]);

  return (
    <>
      <header className="suites-hero">
        <div className="suites-hero__inner shell">
          <div className="suites-hero__title">
            <p className="eyebrow">Four ways to stay</p>
            <h1 className="display-title">Room to exhale.</h1>
          </div>
          <div className="suites-hero__copy">
            <p className="lede">Each suite has its own relationship with the landscape—open bay, sunset balcony, sheltered garden, or space for the family. All share the ease of an independent island stay.</p>
            <ul aria-label="Suite collection highlights">
              <li>Four private suites</li>
              <li>Matiatia Bay</li>
              <li>Onsite parking</li>
            </ul>
          </div>
        </div>
        <div className="suites-hero__colour-line" aria-hidden="true"><span /><span /><span /></div>
      </header>

      <section className="suites-list shell" aria-label="Delamore Cove suites">
        {suiteData.map((suite, index) => (
          <article className="suite-row" key={suite.slug}>
            <button className="suite-row__image-button" type="button" onClick={() => openSuite(suite)} aria-label={`View ${suite.name} suite details`}>
              <img className="suite-row__image" src={suite.images[0]} alt={`${suite.name} suite`} loading="lazy" />
              <span>View gallery</span>
            </button>
            <div className="suite-row__content">
              <p className="suite-row__number">0{index + 1} / 04</p>
              <h2>{suite.name}</h2>
              <p className="suite-row__setting">{suite.setting}</p>
              <p className="suite-row__description">{suite.short}</p>
              <dl className="suite-row__facts">
                <div><dt>Sleeps</dt><dd>{suite.sleep}</dd></div>
                <div><dt>Bed</dt><dd>{suite.bed}</dd></div>
              </dl>
              <div className="suite-row__actions">
                <button className="button" type="button" onClick={() => openSuite(suite)}>Explore {suite.name}</button>
                <a className="suite-row__book" href={suite.href} target="_blank" rel="noopener noreferrer">Check current rates</a>
              </div>
            </div>
          </article>
        ))}
      </section>

      <Popup show={Boolean(selectedSuite)} onClose={closeSuite} suite={selectedSuite} />
    </>
  );
};

export default Suites;
