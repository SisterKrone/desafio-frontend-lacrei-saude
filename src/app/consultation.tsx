import { theme } from "../styles/theme";

const { primary: ink, secondary: green, backdrop: mint } = theme.art;
const { surface: white, subtle } = theme;

function Foliage() {
  return (
    <g fill={green}>
      <path d="M79 322C39 290 15 241 20 209Q76 226 79 322M83 307Q63 210 91 180Q115 239 83 307M77 331Q6 318 3 277Q43 276 77 331" />
      <path
        fill={ink}
        d="M462 269Q449 214 516 130Q526 212 462 269M465 298Q480 232 536 216Q533 274 465 298"
      />
      <path d="M468 306Q498 271 532 281Q516 322 468 306" />
      <path
        stroke={white}
        strokeWidth="2"
        fill="none"
        d="M74 311Q57 268 36 237M78 318L86 216M473 247L502 174M477 287L516 240"
      />
    </g>
  );
}

function Speaker() {
  return (
    <>
      {/* Sweater and ribbed collar */}
      <path
        fill={green}
        d="M30 428Q39 293 121 249L171 237Q207 251 227 313L257 428Z"
      />
      <path
        fill={ink}
        d="M56 428Q66 366 117 318L130 428M194 428L191 313L227 365L251 428"
      />
      <path fill={white} d="M129 177L194 218L180 273Q151 294 108 254Z" />
      <path fill={mint} d="M125 209L188 232L180 266Q137 251 125 209" />
      <path fill={ink} d="M108 238Q137 273 183 267L188 284Q135 299 94 251Z" />
      <path
        fill="none"
        stroke={mint}
        strokeWidth="2"
        d="M109 250L103 257M120 260L115 267M133 267L130 275M147 272L145 280M161 274L161 282M175 273L177 281"
      />
      {/* Profile */}
      <path
        fill={white}
        stroke={ink}
        strokeWidth="2.5"
        d="M130 207Q99 159 141 125Q183 91 213 134Q223 150 222 171L234 190Q237 195 222 197Q219 248 191 239Q162 234 151 211"
      />
      <path
        fill={ink}
        d="M125 228Q108 211 102 193C69 183 63 157 78 136Q57 91 108 90Q116 54 157 77C178 57 202 74 202 86Q254 77 250 116Q250 144 211 140Q185 136 168 150L163 180L150 178L147 205Z"
      />
      <path
        fill="none"
        stroke={green}
        strokeWidth="3"
        d="M87 140Q83 112 116 109M123 96Q153 81 169 97M185 105Q222 88 232 111M100 163Q106 131 143 131"
      />
      <path d="M156 182C129 153 120 208 151 202" fill={white} />
      <g stroke={ink} strokeWidth="3" fill="none">
        <path d="M140 185L147 191M191 158Q200 151 208 157M198 173Q202 165 207 172M200 209Q208 215 218 209" />
        <circle cx="143" cy="207" r="8" />
      </g>
      <path d="M182 185l-4 6m11-6-4 6" stroke={green} strokeWidth="2" />
      {/* A raised hand, open to the listener */}
      <path
        fill={white}
        stroke={ink}
        strokeWidth="2.5"
        transform="translate(36 61) scale(.82)"
        d="M179 341L211 319Q222 311 224 278Q225 265 232 272L236 293L276 262Q287 255 287 266L300 260Q313 257 308 269Q322 268 313 281Q321 285 306 298L265 329Q251 339 229 342L205 369Z"
      />
      <path
        stroke={ink}
        strokeWidth="2"
        fill="none"
        transform="translate(36 61) scale(.82)"
        d="M287 266L258 289M308 269L269 298M313 281L279 306M236 293Q251 294 251 310"
      />
      <path
        fill={green}
        d="M77 428L100 343Q125 282 156 324L169 344L203 318L235 362L165 428Z"
      />
      <path
        stroke={mint}
        strokeWidth="3"
        fill="none"
        d="M81 400Q95 322 127 316Q151 312 169 344L137 369M195 329L223 367M186 336L215 374"
      />
    </>
  );
}

function Listener() {
  return (
    <>
      {/* Hair, neck and face */}
      <path
        fill={ink}
        d="M333 135C291 76 359 29 410 69C444 75 468 117 447 162L422 219L331 184Z"
      />
      <circle cx="446" cy="81" r="43" fill={ink} />
      <path
        fill="none"
        stroke={green}
        strokeWidth="3"
        d="M421 59Q467 32 476 76M437 68Q452 59 461 72M438 113Q426 84 404 76"
      />
      <path fill={green} d="M354 177L413 158L427 225L361 266L343 248Z" />
      <path fill={ink} d="M347 231L354 179L396 167Q390 212 347 231" />
      <path
        fill={green}
        d="M333 100Q348 133 394 136L391 151C406 127 429 150 409 166Q405 169 394 168Q373 215 329 207Q310 204 315 163Q299 161 304 153L320 136Q324 109 333 100"
      />
      <path
        stroke={ink}
        strokeWidth="3"
        fill="none"
        d="M400 156L405 151M339 129Q349 123 358 131M340 147Q346 140 352 149M317 178Q327 185 337 177"
      />
      <path
        fill="none"
        stroke={white}
        strokeWidth="2.5"
        d="M326 137L365 141Q365 171 342 166Q324 163 326 137ZM365 143L395 145M326 140L314 138M320 132L303 131Q302 150 310 147"
      />
      <circle fill={white} cx="402" cy="172" r="5" />
      <path stroke={mint} strokeWidth="2" d="M359 174l-5 5m12-5-5 5" />
      {/* Coat and stethoscope */}
      <path
        fill={white}
        stroke={ink}
        strokeWidth="2.5"
        d="M304 428L312 290Q321 238 346 225L351 248L423 199C501 222 495 320 519 428Z"
      />
      <path fill={ink} d="M341 340L338 243L354 246L400 230Z" />
      <path
        fill={mint}
        d="M325 268L344 216L341 340L315 284L337 271ZM341 340L427 191L446 244L412 248L427 265Z"
      />
      <g fill="none" stroke={ink} strokeWidth="4">
        <path d="M330 266Q333 224 348 222M425 208Q465 230 444 291" />
        <path d="M310 326Q295 247 332 262Q370 277 337 332" />
      </g>
      <g fill={ink}>
        <circle cx="310" cy="326" r="5" />
        <circle cx="337" cy="332" r="5" />
        <circle cx="443" cy="296" r="17" />
      </g>
      <circle cx="443" cy="296" r="11" fill={mint} />
      <path
        stroke={ink}
        strokeWidth="2.5"
        fill="none"
        d="M423 333L482 330L484 368L457 383L425 372ZM409 365L412 428M354 350L332 426"
      />
      <path fill={green} d="M436 313L441 313L443 331L438 331Z" />
      <circle fill={ink} cx="360" cy="370" r="4" />
      <circle fill={ink} cx="351" cy="404" r="4" />
    </>
  );
}

export function Consultation() {
  return (
    <svg
      width="540"
      height="440"
      viewBox="0 0 540 440"
      aria-hidden="true"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        fill={mint}
        d="M91 418C-19 316 24 120 155 45C284-29 477 45 499 175Q525 318 441 418Z"
      />
      <path
        fill={subtle}
        d="M242 124C296 69 408 132 406 209Q403 282 326 314Q219 368 199 300Q180 212 242 124"
      />
      <Foliage />
      <Listener />
      <Speaker />
      <path fill={ink} d="M13 426H528V430H13Z" />
      <path
        fill={white}
        d="M222 50C222-1 318-4 318 50Q318 87 276 90L251 105L255 88Q222 80 222 50Z"
      />
      <path
        fill={green}
        d="M270 72C265 67 246 55 246 43C246 29 264 26 270 39C277 26 294 29 294 43C294 55 275 68 270 72Z"
      />
      <path
        fill={white}
        d="M68 172Q70 189 84 190Q70 192 68 208Q66 192 52 190Q66 189 68 172M466 154Q468 167 479 169Q468 170 466 184Q464 170 453 169Q464 167 466 154"
      />
      <path
        stroke={green}
        strokeWidth="4"
        d="M191 53L178 39M202 43L199 24M342 40L354 27M335 29L339 13"
      />
    </svg>
  );
}
