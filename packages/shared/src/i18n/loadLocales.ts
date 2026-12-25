import { registerCatalog } from './catalog';
import type { Messages } from './en';

import en from './locales/en.json';
import ru from './locales/ru.json';
import uk from './locales/uk.json';
import be from './locales/be.json';
import pl from './locales/pl.json';
import cs from './locales/cs.json';
import sk from './locales/sk.json';
import sl from './locales/sl.json';
import hr from './locales/hr.json';
import sr from './locales/sr.json';
import bs from './locales/bs.json';
import mk from './locales/mk.json';
import bg from './locales/bg.json';
import sq from './locales/sq.json';
import ro from './locales/ro.json';
import hu from './locales/hu.json';
import de from './locales/de.json';
import nl from './locales/nl.json';
import fr from './locales/fr.json';
import it from './locales/it.json';
import es from './locales/es.json';
import pt from './locales/pt.json';
import ca from './locales/ca.json';
import gl from './locales/gl.json';
import eu from './locales/eu.json';
import ga from './locales/ga.json';
import cy from './locales/cy.json';
import gd from './locales/gd.json';
import lb from './locales/lb.json';
import fy from './locales/fy.json';
import da from './locales/da.json';
import sv from './locales/sv.json';
import nb from './locales/nb.json';
import nn from './locales/nn.json';
import is from './locales/is.json';
import fo from './locales/fo.json';
import fi from './locales/fi.json';
import et from './locales/et.json';
import lv from './locales/lv.json';
import lt from './locales/lt.json';
import el from './locales/el.json';
import mt from './locales/mt.json';
import tr from './locales/tr.json';
import hy from './locales/hy.json';
import ka from './locales/ka.json';
import az from './locales/az.json';
import rm from './locales/rm.json';

const LOCALES: Record<string, Partial<Messages>> = {
  en, ru, uk, be, pl, cs, sk, sl, hr, sr, bs, mk, bg, sq, ro, hu, de, nl, fr, it, es, pt,
  ca, gl, eu, ga, cy, gd, lb, fy, da, sv, nb, nn, is, fo, fi, et, lv, lt, el, mt, tr, hy, ka, az, rm,
};

let loaded = false;

export function loadAllLocales() {
  if (loaded) return;
  for (const [code, messages] of Object.entries(LOCALES)) {
    registerCatalog(code, messages);
  }
  loaded = true;
}
