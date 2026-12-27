import { useState } from 'react';
import PropTypes from 'prop-types';
import { LangContext } from './LangContext';
import { CLE_LANGUE, langueParDefaut } from '../utils/preferences';

export function LangProvider({ children }) {
  const [lang, setLangActuelle] = useState(() => {
    return localStorage.getItem(CLE_LANGUE) || langueParDefaut()
  });

  const setLang = (langue) => {
    localStorage.setItem(CLE_LANGUE, langue)
    setLangActuelle(langue)
  };

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  );
}

LangProvider.propTypes = {
  children: PropTypes.node.isRequired
};
