import s, { cloneElement as c, createElement as l, useCallback as u, useEffect as i, useRef as a, useState as o } from "react";
import e, { oneOf as t, oneOfType as n, shape as r } from "prop-types";
import d from "accounting";
import { debounce as f, range as p, startCase as m, throttle as h, union as g, uniqueId as _ } from "lodash-es";
import { FontAwesomeIcon as v } from "@fortawesome/react-fontawesome";
import { Fragment as y, jsx as b, jsxs as x } from "react/jsx-runtime";
import { CSSTransition as S, TransitionGroup as C } from "react-transition-group";
import { faAngleDoubleRight as w, faCheckCircle as T, faEnvelope as E, faFileDownload as D, faLink as O, faSpinner as k } from "@fortawesome/free-solid-svg-icons";
import A from "classnames";
import { faCalendarAlt as j } from "@fortawesome/free-regular-svg-icons";
import { faFacebookSquare as M, faLinkedin as N, faRedditSquare as P } from "@fortawesome/free-brands-svg-icons";
// helpers/moneyFormatter.js
var F = {
	symbol: "$",
	precision: 0,
	format: {
		pos: "%s%v",
		neg: "-%s%v",
		zero: "%s%v"
	}
}, I = {
	TRILLION: 1e12,
	BILLION: 1e9,
	MILLION: 1e6,
	THOUSAND: 1e3
}, L = {
	TRILLION: "T",
	BILLION: "B",
	MILLION: "M",
	THOUSAND: "k"
}, R = {
	TRILLION: "trillion",
	BILLION: "billion",
	MILLION: "million",
	THOUSAND: "thousand"
}, z = (e, t) => {
	let n = Object.assign({}, F, { precision: t });
	return d.formatMoney(e, n);
}, B = (e) => {
	let t = Math.abs(e), n = 1, r = "", i = "";
	return t >= I.TRILLION ? (n = I.TRILLION, r = L.TRILLION, i = R.TRILLION) : t >= I.BILLION ? (n = I.BILLION, r = L.BILLION, i = R.BILLION) : t >= I.MILLION ? (n = I.MILLION, r = L.MILLION, i = R.MILLION) : t >= I.THOUSAND && (n = I.THOUSAND, r = L.THOUSAND, i = R.THOUSAND), {
		unit: n,
		unitLabel: r,
		longLabel: i
	};
}, V = (e) => {
	let t = Object.assign({}, F, { symbol: "" });
	return d.formatMoney(e, t);
}, H = (e, t) => {
	let n = Object.assign({}, F, {
		symbol: "",
		precision: t
	});
	return d.formatMoney(e, n);
}, 
// helpers/paginationHelper.js
ee = (e, t, n) => {
	let r = (e - 1) * t + 1, i = e * t;
	return e === Math.ceil(n / t) && (i = n), {
		start: r,
		end: i
	};
}, 
// components/pagination/Pager.jsx
te = {
	changePage: e.func.isRequired,
	totalItems: e.number.isRequired,
	currentPage: e.number.isRequired,
	pageSize: e.number.isRequired,
	hideLast: e.bool
}, ne = class extends s.Component {
	getPager() {
		let { totalItems: e, currentPage: t, pageSize: n, changePage: r, hideLast: i } = this.props, a = Math.ceil(e / n), o, s, c = /* @__PURE__ */ b("li", {
			className: "pager__ellipsis",
			children: "..."
		}), l = /* @__PURE__ */ b("li", {
			className: "pager__ellipsis",
			children: "..."
		}), u = /* @__PURE__ */ b("li", {
			className: "pager__item",
			children: /* @__PURE__ */ b("button", {
				className: "pager__button",
				type: "button",
				onClick: () => r(1),
				children: 1
			})
		}), d = /* @__PURE__ */ b("li", {
			className: `pager__item ${i ? "hideLast" : ""}`,
			children: /* @__PURE__ */ b("button", {
				className: "pager__button",
				type: "button",
				onClick: () => r(a),
				children: H(a, 0)
			})
		});
		a < 5 ? (o = 1, s = a, d = u = l = c = "") : (o = t - 1, s = t + 1, t < 4 ? (u = c = "", t === 1 ? (o = t, s = t + 2) : t === 3 && (o = 1, s = 4)) : t > a - 3 && (d = l = "", t === a ? (o = t - 2, s = t) : t === a - 2 && (o = t - 1, s = a)));
		let f = (t - 1) * n, m = Math.min(f + (n - 1), e - 1), h = p(o, s + 1);
		return {
			totalPages: a,
			startPage: o,
			endPage: s,
			startIndex: f,
			endIndex: m,
			pages: h,
			prevEllipses: c,
			nextEllipses: l,
			firstButton: u,
			lastButton: d
		};
	}
	generatePageButtons(e) {
		let { currentPage: t } = this.props;
		return e.map((e, n) => /* @__PURE__ */ b("li", {
			className: "pager__item",
			children: /* @__PURE__ */ b("button", {
				className: `pager__button ${t === e ? "pager__button_active" : ""}`,
				type: "button",
				onClick: () => this.props.changePage(e),
				children: H(e, 0)
			})
		}, n));
	}
	render() {
		let { currentPage: e, changePage: t } = this.props, n = this.getPager(), r = this.generatePageButtons(n.pages, n.totalPages);
		return /* @__PURE__ */ x("ul", {
			className: "pager",
			children: [
				/* @__PURE__ */ b("li", {
					className: "pager__item",
					children: /* @__PURE__ */ b("button", {
						className: `pager__button ${e === 1 ? "pager__button_disabled" : ""}`,
						type: "button",
						disabled: e === 1,
						onClick: () => t(e - 1),
						title: "Previous page",
						children: /* @__PURE__ */ b(v, { icon: "angle-left" })
					})
				}),
				n.firstButton,
				n.prevEllipses,
				r,
				n.nextEllipses,
				n.lastButton,
				/* @__PURE__ */ b("li", {
					className: "pager__item",
					children: /* @__PURE__ */ b("button", {
						className: `pager__button ${e === n.totalPages ? "pager__button_disabled" : ""}`,
						type: "button",
						disabled: e === n.totalPages,
						onClick: () => t(e + 1),
						title: "Next page",
						children: /* @__PURE__ */ b(v, { icon: "angle-right" })
					})
				})
			]
		});
	}
};
ne.propTypes = te;
// components/pagination/LimitSelector.jsx
var re = {
	changeLimit: e.func.isRequired,
	pageSize: e.number,
	limitList: e.arrayOf(e.number),
	label: e.string
}, ie = ({ changeLimit: e, pageSize: t = 10, limitList: n = [
	10,
	25,
	50,
	100
], label: r }) => {
	let i = (t) => {
		t.preventDefault(), e(parseInt(t.target.value, 10));
	}, a = r || "Rows per page: ", o = n.map((e) => /* @__PURE__ */ b("option", {
		value: e,
		children: e
	}, `limit-${e}`));
	return /* @__PURE__ */ x("div", {
		className: "usa-dt-pagination__limit-selector__wrapper",
		children: [/* @__PURE__ */ b("label", { children: a }), /* @__PURE__ */ b("select", {
			onChange: i,
			value: t,
			className: "usa-dt-pagination__limit-selector",
			"aria-label": "limit-dropdown",
			children: o
		})]
	});
};
ie.propTypes = re;
// components/pagination/GoToPage.jsx
var ae = {
	changePage: e.func.isRequired,
	totalPages: e.number,
	id: e.string
}, oe = ({ changePage: e, totalPages: t = 1, id: n = "usa-dt-pagination-go-to" }) => {
	let [r, i] = o(""), a = t > 1 ? `1-${t}` : "1", s = () => !(r === "" || parseInt(r, 10) < 1 || parseInt(r, 10) > t), c = (t) => {
		t.preventDefault(), s() && e(parseInt(r, 10));
	};
	return /* @__PURE__ */ x("form", {
		className: "usa-dt-pagination__go-to",
		children: [
			/* @__PURE__ */ b("label", {
				htmlFor: `${n}-go-to`,
				children: "Go to page"
			}),
			/* @__PURE__ */ b("input", {
				type: "number",
				id: `${n}-go-to`,
				title: `Enter a number between 1 and ${t}`,
				min: "1",
				max: t,
				placeholder: a,
				value: r,
				onChange: (e) => {
					i(e.target.value);
				},
				onSubmit: c
			}),
			/* @__PURE__ */ b("button", {
				type: "submit",
				onClick: c,
				disabled: !s(),
				children: "Go"
			})
		]
	});
};
oe.propTypes = ae;
// components/pagination/Pagination.jsx
var se = {
	changePage: e.func.isRequired,
	totalItems: e.number.isRequired,
	currentPage: e.number,
	pageSize: e.number,
	resultsText: e.oneOfType([e.bool, e.element]),
	limitSelector: e.bool,
	changeLimit: e.func,
	goToPage: e.bool,
	id: e.string,
	hideLast: e.bool
}, ce = ({ changePage: e, totalItems: t, currentPage: n = 1, pageSize: r = 10, resultsText: i = !1, limitSelector: a = !1, changeLimit: o = () => {}, goToPage: c = !1, id: l, hideLast: u = !1 }) => {
	let d = Math.ceil(t / r), f = () => {
		if (s.isValidElement(i)) return i;
		if (i) {
			let e = ee(n, r, t), i = H(e.start, 0), a = H(e.end, 0), o = H(t, 0);
			return /* @__PURE__ */ b("div", {
				className: "usa-dt-pagination__totals",
				children: `${i}-${a} of ${o} results`
			});
		}
		return null;
	}, p = a ? /* @__PURE__ */ b(ie, {
		changeLimit: o,
		pageSize: r
	}) : null, m = c ? /* @__PURE__ */ b(oe, {
		changePage: e,
		totalPages: d,
		id: l
	}) : null;
	return !a && d <= 1 ? null : /* @__PURE__ */ x("div", {
		className: "usa-dt-pagination",
		children: [f(), /* @__PURE__ */ x("div", {
			className: "usa-dt-pagination__wrapper",
			children: [
				p,
				/* @__PURE__ */ b(ne, {
					changePage: e,
					totalItems: t,
					currentPage: n,
					pageSize: r,
					hideLast: u
				}),
				m
			]
		})]
	});
};
ce.propTypes = se;
// components/Picker.jsx
var U = "usa-dt-picker__button-icon--svg", le = {
	sortFn: e.func,
	icon: e.node,
	selectedOption: e.oneOfType([e.node, e.string]),
	className: e.string,
	id: e.string,
	options: e.arrayOf(e.shape({
		name: e.oneOfType([e.string, e.node]),
		value: e.any,
		onClick: e.func,
		classNames: e.string
	})),
	dropdownDirection: e.oneOf(["left", "right"]),
	isFixedWidth: e.bool,
	children: e.node,
	backgroundColor: e.string,
	notEnabled: e.bool,
	buttonClassNames: e.string,
	pickerListClassNames: e.string
}, ue = (e, t, n) => e.name === n ? -1 : t.name === n ? 1 : e.name < t.name ? -1 : +(e.name > t.name), W = ({ className: e = "", id: t = "", options: n, selectedOption: r, icon: s = null, sortFn: c = ue, isFixedWidth: l = !1, children: u, dropdownDirection: d = "right", backgroundColor: f = "#1a4480", notEnabled: p, buttonClassNames: m = "", pickerListClassNames: h = "" }) => {
	let g = a(null), S = a(null), [C, w] = o(!1), [T, E] = o({
		top: 0,
		width: 0,
		left: 0,
		right: 0
	}), D = (e) => {
		e.preventDefault(), p || w(!C);
	}, O = (e, t) => c(e, t, r), k = () => {
		S.current && g.current && E({
			top: S.current.offsetHeight,
			width: S.current.offsetWidth,
			left: S.current.offsetLeft,
			right: g.current.offsetWidth - (S.current.offsetWidth + S.current.offsetLeft)
		});
	};
	return i(() => {
		T.width !== 0 && l && S.current && S.current.offsetWidth !== T.width && k();
	}), i(() => {
		let e = (e) => {
			C && g.current && !g.current.contains(e.target) && e.target.id !== `${t}-${U}` && e.target.parentNode.id !== `${t}-${U}` && w(!1);
		};
		return k(), document.addEventListener("click", e), () => {
			document.removeEventListener("click", e);
		};
	}, [C]), /* @__PURE__ */ b("div", {
		id: t,
		className: `usa-dt-picker ${e}`,
		ref: g,
		style: { backgroundColor: f },
		children: /* @__PURE__ */ x("div", {
			className: "usa-dt-picker__dropdown-container",
			style: { backgroundColor: f },
			children: [/* @__PURE__ */ x("button", {
				style: { backgroundColor: f },
				ref: S,
				type: "button",
				"aria-label": "Dropdown Toggle Button",
				className: `usa-dt-picker__button ${m}`,
				onClick: D,
				children: [s && /* @__PURE__ */ b("div", {
					className: "usa-dt-picker__icon",
					children: s
				}), u || /* @__PURE__ */ x(y, { children: [/* @__PURE__ */ b("span", {
					className: "usa-dt-picker__button-text",
					style: { backgroundColor: f },
					children: r
				}), /* @__PURE__ */ x("span", {
					className: "usa-dt-picker__button-icon",
					children: [!C && /* @__PURE__ */ b(v, {
						id: `${t}-${U}`,
						icon: "chevron-down",
						alt: "Toggle menu",
						color: "#555"
					}), C && /* @__PURE__ */ b(v, {
						id: `${t}-${U}`,
						icon: "chevron-up",
						alt: "Toggle menu",
						color: "#555"
					})]
				})] })]
			}), /* @__PURE__ */ b("ul", {
				className: `usa-dt-picker__list ${h} ${C ? "" : "hide"}`,
				style: (() => {
					let e = {
						top: `${T.top}px`,
						left: `${T.left}px`
					};
					return l && d === "right" ? {
						...e,
						width: `${T.width}px`
					} : l && d === "left" ? {
						top: e.top,
						right: `${T.right}`,
						width: `${T.width}px`
					} : d === "left" ? {
						top: e.top,
						right: `${T.right}px`
					} : e;
				})(),
				children: n.sort(O).map((e) => ({
					...e,
					onClick: ((e) => (t) => {
						e(t), w(!1);
					})(e.onClick)
				})).map((e) => /* @__PURE__ */ b("li", {
					className: `usa-dt-picker__list-item ${e?.classNames ? e.classNames : ""}`,
					children: /* @__PURE__ */ b("button", {
						className: `usa-dt-picker__item ${e.name === r ? "active" : ""}`,
						type: "button",
						value: `${e.value || e.name}`,
						onClick: (t) => {
							t.preventDefault(), e.onClick(e.value);
						},
						onKeyDown: (t) => {
							e.name === "reddit" && t.key === "Tab" && w(!C);
						},
						children: e.component ? e.component : e.name
					})
				}, _()))
			})]
		})
	});
};
W.propTypes = le;
// components/quarterPicker/QuarterButton.jsx
var de = {
	disabled: e.bool,
	active: e.bool,
	showPeriods: e.bool,
	quarter: e.string,
	handleSelection: e.func,
	handleHover: e.func,
	handleBlur: e.func,
	toggleTooltip: e.func,
	title: e.string
}, G = ({ disabled: e, active: t, quarter: n, handleSelection: r, toggleTooltip: i, title: a = "", handleHover: o, handleBlur: s, showPeriods: c = !1 }) => {
	let l = a || `Q ${n}`, u = () => {
		e ? i(n) : o(n, c ? "period" : "quarter");
	}, d = () => {
		i(0), s(c ? "period" : "quarter");
	}, f = (t) => {
		t.preventDefault(), e || r(n);
	}, p = e ? "usa-dt-quarter-picker__quarter_disabled " : "";
	return n === "1" ? p += "usa-dt-quarter-picker__quarter_first" : n === "4" ? p += "usa-dt-quarter-picker__quarter_last" : a.includes("-") && (p += "usa-dt-quarter-picker__quarter_double"), !e && t && (p += " usa-dt-quarter-picker__quarter_active"), /* @__PURE__ */ b("button", {
		className: `usa-dt-quarter-picker__quarter ${p}`,
		onMouseDown: f,
		onClick: f,
		onMouseOver: u,
		onMouseEnter: u,
		onFocus: u,
		onMouseLeave: d,
		onBlur: d,
		"aria-disabled": e,
		children: l
	});
};
G.propTypes = de;
// components/quarterPicker/QuarterPicker.jsx
var et = (e = []) => {
	let [t, n] = o(e);
	return [t, (e) => {
		let r = parseInt(e, 10), i = t.map((e) => parseInt(e, 10)).filter((e) => e <= r).map((e) => `${e}`);
		n(i.concat([e]));
	}];
}, tt = [
	[{
		title: "1 - 2",
		id: "2",
		className: "double-period"
	}, {
		title: "3",
		id: "3"
	}],
	[
		{
			title: "4",
			id: "4"
		},
		{
			title: "5",
			id: "5"
		},
		{
			title: "6",
			id: "6"
		}
	],
	[
		{
			title: "7",
			id: "7"
		},
		{
			title: "8",
			id: "8"
		},
		{
			title: "9",
			id: "9"
		}
	],
	[
		{
			title: "10",
			id: "10"
		},
		{
			title: "11",
			id: "11"
		},
		{
			title: "12",
			id: "12"
		}
	]
], nt = (e, t) => t.some((t) => parseInt(t, 10) >= parseInt(e, 10)), rt = {
	handleSelection: e.func,
	selectedQuarters: e.arrayOf(e.string),
	disabledQuarters: e.arrayOf(e.string),
	selectedPeriods: e.arrayOf(e.string),
	disabledPeriods: e.arrayOf(e.string),
	periodsPerQuarter: e.arrayOf(e.arrayOf(e.shape({
		title: e.string,
		id: e.string
	}))),
	showPeriods: e.bool,
	isCumulative: e.bool
}, it = ({ handleSelection: e, disabledQuarters: t = [], disabledPeriods: n = [], periodsPerQuarter: r = tt, selectedQuarters: i = [], selectedPeriods: a = [], showPeriods: s = !1, isCumulative: c = !1 }) => {
	let [l, u] = o(""), [d, f] = o(""), p = (e, t = "quarter") => {
		t === "quarter" ? f(e) : u(e);
	}, m = (e = "quarter") => {
		e === "quarter" ? f("") : u("");
	};
	return /* @__PURE__ */ b("div", {
		className: "usa-dt-quarter-picker",
		children: /* @__PURE__ */ b("ul", {
			className: "usa-dt-quarter-picker__list",
			children: [
				,
				,
				,
				,
			].fill(0).map((o, u) => {
				let f = u + 1, h = `${f}`;
				if (s) {
					let t = r[u], i = t.every((e) => n.includes(e.id));
					return /* @__PURE__ */ x("li", {
						className: "usa-dt-quarter-picker__list-item usa-dt-quarter-picker__period-list-container",
						children: [/* @__PURE__ */ b("p", {
							className: i ? "disabled" : "",
							children: `Q${f}`
						}), /* @__PURE__ */ b("ul", {
							className: "usa-dt-quarter-picker__period-list",
							children: t.map((t) => /* @__PURE__ */ b("li", {
								className: Object.keys(t).includes("className") ? `${t.className} usa-dt-quarter-picker__list-item` : "usa-dt-quarter-picker__list-item",
								children: /* @__PURE__ */ b(G, {
									showPeriods: s,
									quarter: t.id,
									title: t.title,
									disabled: n.includes(t.id),
									active: nt(t.id, a) || parseInt(l, 10) >= parseInt(t.id, 10),
									handleHover: p,
									handleBlur: m,
									handleSelection: e,
									toggleTooltip: () => {}
								})
							}, _()))
						})]
					}, _());
				}
				return /* @__PURE__ */ b("li", {
					className: "usa-dt-quarter-picker__list-item",
					children: /* @__PURE__ */ b(G, {
						quarter: h,
						disabled: t.includes(h),
						active: c ? nt(h, i) || parseInt(d, 10) >= f : i.includes(h) || d === h,
						handleSelection: e,
						handleHover: p,
						handleBlur: m,
						toggleTooltip: () => {}
					})
				}, _());
			})
		})
	});
};
it.propTypes = rt;
// components/SearchBar.jsx
var at = {
	onSearch: e.func,
	minChars: e.number,
	isDisabled: e.bool,
	throttleOnChange: e.number,
	inputTitle: e.string,
	placeholder: e.string
}, ot = ({ onSearch: e, minChars: t = 2, isDisabled: n = !1, throttleOnChange: r = 500, inputTitle: i = "Search Input", placeholder: a = "" }) => {
	let [s, c] = o(""), [l, u] = o(""), d = () => {
		c(""), e(""), u("");
	}, f = h((e) => ((e, t) => !(!t || e.target.value))(e, l) ? d() : c(e.target.value), r), p = () => {
		let t = s.trim();
		e(t), c(t), u(t);
	}, m = (e) => (e.preventDefault(), ((e, t, n) => !(e && t === e || t && e.length < n))(s, l, t) ? p() : d()), g = "search";
	return (s && l === s || l && s.length < t) && (g = "times"), /* @__PURE__ */ x("form", {
		className: "usa-dt-search-bar",
		children: [/* @__PURE__ */ b("input", {
			className: "usa-dt-search-bar__input",
			"aria-label": "Search Input",
			title: i,
			value: s,
			type: "text",
			disabled: n,
			onChange: f,
			placeholder: a
		}), /* @__PURE__ */ b("button", {
			disabled: s.length < t && !l || n,
			"aria-label": "Search Button",
			title: g === "search" ? "Submit Search Button" : "Remove Input Value Button",
			onClick: m,
			className: "usa-dt-search-bar__button",
			children: /* @__PURE__ */ b(v, { icon: g })
		})]
	});
};
ot.propTypes = at;
// components/messages/GenericMessage.jsx
var st = {
	title: e.string.isRequired,
	description: e.string,
	icon: e.object,
	className: e.string
}, K = ({ icon: e, title: t, description: n, className: r }) => /* @__PURE__ */ x("div", {
	className: `usda-message${r && ` usda-message_${r}`}`,
	children: [
		e && /* @__PURE__ */ b("div", {
			className: "usda-message__icon",
			children: e
		}),
		/* @__PURE__ */ b("div", {
			className: "usda-message__title",
			children: t
		}),
		n && /* @__PURE__ */ b("div", {
			className: "usda-message__description",
			children: n
		})
	]
});
K.propTypes = st;
// components/messages/ErrorMessage.jsx
var ct = { description: e.string }, q = ({ description: e = "Something went wrong while gathering your data." }) => /* @__PURE__ */ b(K, {
	description: e,
	title: "An error occurred",
	icon: /* @__PURE__ */ b(v, { icon: "exclamation-triangle" }),
	className: "error"
});
q.propTypes = ct;
// components/messages/LoadingMessage.jsx
var J = ({ loadingText: e = "Gathering your data..." }) => /* @__PURE__ */ b(C, {
	className: "usda-message usda-message_loading",
	children: /* @__PURE__ */ b(S, {
		classNames: "usda-loading-animation__container",
		timeout: {
			exit: 225,
			enter: 195
		},
		exit: !0,
		children: /* @__PURE__ */ x("div", {
			className: "usda-loading-animation__container",
			children: [/* @__PURE__ */ b("div", {
				className: "usda-loading-animation",
				children: /* @__PURE__ */ x("svg", {
					className: "usda-loading-bars",
					xmlns: "http://www.w3.org/2000/svg",
					version: "1.1",
					width: "50",
					height: "50",
					style: { opacity: 0 },
					children: [
						/* @__PURE__ */ b("rect", {
							className: "bar-one",
							x: "0",
							y: "0",
							height: "50",
							width: "10"
						}),
						/* @__PURE__ */ b("rect", {
							className: "bar-two",
							x: "13",
							y: "0",
							height: "50",
							width: "10"
						}),
						/* @__PURE__ */ b("rect", {
							className: "bar-three",
							x: "26",
							y: "0",
							height: "50",
							width: "10"
						}),
						/* @__PURE__ */ b("rect", {
							className: "bar-four",
							x: "39",
							y: "0",
							height: "50",
							width: "10"
						})
					]
				})
			}), /* @__PURE__ */ b("div", {
				className: "loading-message",
				children: e
			})]
		})
	})
});
J.propTypes = { loadingText: e.string };
// components/messages/NoResultsMessage.jsx
var lt = () => /* @__PURE__ */ b(K, {
	title: "No Results",
	description: "No available data to display.",
	className: "no-results"
}), 
// components/table/ExpandableRow.jsx
ut = {
	data: e.object,
	columns: e.array,
	oddClass: e.string,
	divider: e.string
}, dt = ({ data: e, columns: t, oddClass: n, divider: r }) => {
	let [i, a] = o(e.expanded || !1), s = i ? "chevron-down" : "chevron-right", c = t.map(({ title: e }) => e), l = () => {
		a(!i);
	}, u = /* @__PURE__ */ b("tr", {
		className: `usda-table__child-row usda-table__child-row_divider${n}`,
		children: t.map((e, t) => t === 0 ? /* @__PURE__ */ b("td", {
			className: "usda-table__cell usda-table__cell_child",
			children: /* @__PURE__ */ b("div", {
				className: "usda-table__child-cell-content",
				children: r
			})
		}, _()) : /* @__PURE__ */ b("td", {
			className: "usda-table__cell usda-table__cell_child",
			children: /* @__PURE__ */ b("div", {
				className: "usda-table__child-cell-content",
				children: "\xA0"
			})
		}, _()))
	}), d = (e, t) => e ? t && r && e.title === "name" ? r : e.displayName : null;
	return /* @__PURE__ */ x(y, { children: [/* @__PURE__ */ b("tr", {
		className: `usda-table__row${n} usda-table__row_expandable ${i ? "usda-table__row_is-expanded" : ""}`,
		children: c.map((n, r) => n === "name" && e.children ? /* @__PURE__ */ b("td", {
			className: "usda-table__cell",
			"data-label": d(t[r]),
			children: /* @__PURE__ */ x("div", {
				className: "usda-table__expandable-cell-content",
				children: [/* @__PURE__ */ b("button", {
					className: "usda-table__expand-button",
					"aria-label": "Expand Table Row Button",
					onClick: l,
					children: /* @__PURE__ */ b(v, { icon: s })
				}), e.name]
			})
		}, _()) : /* @__PURE__ */ b("td", {
			className: `usda-table__cell${n === "name" ? " usda-table__cell_name" : ""}${t[r].right ? " usda-table__cell_right" : ""}`,
			"data-label": d(t[r]),
			children: e[n]
		}, _()))
	}), e.children && i ? /* @__PURE__ */ x(y, { children: [r && u, e.children.map((r, i) => {
		let a = i === e.children.length - 1 ? " usda-table__child-row_last" : "";
		return /* @__PURE__ */ b("tr", {
			className: `usda-table__child-row${a}${n}`,
			children: c.map((e, n) => /* @__PURE__ */ b("td", {
				className: `usda-table__cell ${t[n].right ? " usda-table__cell_right" : ""} usda-table__cell_child`,
				"data-label": d(t[n], !0),
				children: /* @__PURE__ */ b("div", {
					className: "usda-table__child-cell-content",
					children: r[e]
				})
			}, _()))
		}, _());
	})] }) : null] });
};
dt.propTypes = ut;
// components/table/TableHeader.jsx
var en = ({ clickedSort: e, displayName: t, currentSort: n, title: r }) => {
	let i = n?.field === r && n?.direction === "asc" ? " table-header__icon_active" : "", a = n?.field === r && n?.direction === "desc" ? " table-header__icon_active" : "";
	return /* @__PURE__ */ x("div", {
		className: "table-header__sort",
		children: [/* @__PURE__ */ b("button", {
			type: "button",
			onClick: e,
			className: `table-header__icon${i}`,
			value: "asc",
			title: `Sort table by ascending ${t}`,
			"aria-label": `Sort table by ascending ${t}`,
			children: /* @__PURE__ */ b(v, {
				size: "2x",
				icon: "caret-up"
			})
		}), /* @__PURE__ */ b("button", {
			type: "button",
			onClick: e,
			className: `table-header__icon${a}`,
			value: "desc",
			title: `Sort table by descending ${t}`,
			"aria-label": `Sort table by descending ${t}`,
			children: /* @__PURE__ */ b(v, {
				size: "2x",
				icon: "caret-down"
			})
		})]
	});
};
en.propTypes = {
	title: e.string.isRequired,
	displayName: e.oneOfType([e.string, e.element]).isRequired,
	currentSort: r({
		direction: t(["asc", "desc"]),
		field: e.string
	}).isRequired,
	clickedSort: e.func.isRequired
};
var tn = {
	title: e.string.isRequired,
	displayName: e.oneOfType([e.string, e.element]).isRequired,
	currentSort: r({
		direction: t(["asc", "desc"]),
		field: e.string
	}),
	updateSort: e.func,
	right: e.bool,
	columnSpan: e.string,
	rowSpan: e.string,
	subColumnNames: e.arrayOf(e.oneOfType([e.string, e.object])),
	className: e.string,
	icon: e.element,
	bodyHeader: e.bool,
	stickyFirstColumn: e.bool,
	columnWidth: e.number,
	highlightedColumns: e.object,
	index: e.number,
	isMobile: e.bool,
	isStacked: e.bool
}, Y = ({ title: e, className: t = "", displayName: n = "", currentSort: r, updateSort: i, right: a, columnSpan: o = "1", rowSpan: s, subColumnNames: c = [], icon: l = /* @__PURE__ */ b(y, {}), bodyHeader: u = !1, stickyFirstColumn: d = !1, columnWidth: f, highlightedColumns: p, index: m, isMobile: h = !1, isStacked: g = !1 }) => {
	let _ = (t, n = e) => {
		i(n, t.target.value);
	}, v = () => s === "0" ? null : c.length ? "1" : "2";
	return g && h ? /* @__PURE__ */ b("div", {
		className: `${t} table-header${u ? " table-header_body-header" : ""} 
            ${d && m === 0 ? " stickyColumn" : ""} ${p ? `table-header__subaward-color-${p.highlightedColumns}` : ""}`,
		style: {
			minWidth: f,
			display: "table-column"
		},
		colSpan: f ? "" : o,
		rowSpan: v(),
		children: /* @__PURE__ */ b("div", {
			className: `table-header__content${a ? " table-header__content_right" : ""}`,
			children: /* @__PURE__ */ x("div", {
				className: "table-header__label",
				children: [
					n,
					l,
					i && !c.length && n && /* @__PURE__ */ b(en, {
						clickedSort: _,
						currentSort: r,
						title: e,
						displayName: n
					})
				]
			})
		})
	}) : /* @__PURE__ */ b("th", {
		className: `${t} table-header${u ? " table-header_body-header" : ""} 
            ${d && m === 0 ? " stickyColumn" : ""} ${p ? `table-header__subaward-color-${p.highlightedColumns}` : ""}`,
		style: { minWidth: f },
		colSpan: f ? "" : o,
		rowSpan: v(),
		scope: "col",
		children: /* @__PURE__ */ b("div", {
			className: `table-header__content${a ? " table-header__content_right" : ""}`,
			children: /* @__PURE__ */ x("div", {
				className: "table-header__label",
				children: [
					n,
					l,
					i && !c.length && n && /* @__PURE__ */ b(en, {
						clickedSort: _,
						currentSort: r,
						title: e,
						displayName: n
					})
				]
			})
		})
	});
};
Y.propTypes = tn;
// components/table/MobileRowSlider.jsx
var nn = {
	row: e.array,
	columns: e.array,
	iValue: e.number,
	atMaxLevel: e.bool
}, rn = (e) => {
	let [t, n] = o(!1), r = (e) => {
		e.stopPropagation(), n(!t);
	}, i = e.atMaxLevel ? null : /* @__PURE__ */ x("div", {
		className: "usda-table__cell usda-table__cell_right button-type__text-left-icon-light",
		children: [
			"View next level",
			" ",
			/* @__PURE__ */ b(v, { icon: w })
		]
	});
	return (e.columns.length >= 6 ? /* @__PURE__ */ x("div", {
		className: `collapsible-row-div ${t ? "row-opened" : ""}`,
		children: [t && /* @__PURE__ */ b("div", {
			className: "collapsible-row--content",
			children: /* @__PURE__ */ b("div", {
				className: "collapsible-row--content-wrapper",
				children: e.row.map((t, n) => {
					if (n >= 6) return e.columns[n]?.bodyHeader ? /* @__PURE__ */ b(Y, {
						className: "table-header_body-header",
						stickyFirstColumn: e.stickyFirstColumn,
						index: n,
						...t
					}, _()) : /* @__PURE__ */ x("div", {
						className: `usda-table__cell${e.columns[n]?.right ? " usda-table__cell_right" : ""}
                                                ${n === 0 && e.stickyFirstColumn ? " stickyColumn" : ""} `,
						children: [e.columns[n] && /* @__PURE__ */ b("div", {
							className: "usda-table__cell-heading-container",
							children: /* @__PURE__ */ b("div", {
								className: "usda-table__cell-heading",
								children: e.columns[n].displayName
							})
						}), /* @__PURE__ */ b("div", {
							className: "usda-table__cell-text",
							children: t
						})]
					}, _());
				})
			})
		}), /* @__PURE__ */ b("div", {
			className: "mobile-gradient__wrapper",
			children: /* @__PURE__ */ x("span", {
				className: "collapsible-row-button",
				role: "button",
				tabIndex: 0,
				onClick: (e) => {
					r(e);
				},
				onKeyUp: (e) => {
					e.key === "Enter" && r(e);
				},
				children: [t ? "Collapse additional details" : "View additional details", t ? /* @__PURE__ */ b(v, {
					className: "chevron",
					icon: "chevron-up"
				}) : /* @__PURE__ */ b(v, {
					className: "chevron",
					icon: "chevron-down"
				})]
			})
		})]
	}) : null) || i;
};
rn.propTypes = nn;
// components/table/TableData.jsx
var an = {
	columns: e.arrayOf(e.object).isRequired,
	rows: e.arrayOf(n([e.array, e.object])).isRequired,
	rowHeight: e.number,
	expandable: e.bool,
	divider: e.string,
	onClickHandler: e.func,
	isMobile: e.bool,
	atMaxLevel: e.bool,
	stickyFirstColumn: e.bool,
	highlightedColumns: e.object,
	isStacked: e.bool,
	newMobileView: e.bool
}, on = ({ columns: e, rows: t, rowHeight: n, expandable: r, divider: a, onClickHandler: s, isMobile: c, atMaxLevel: l, stickyFirstColumn: u = !1, highlightedColumns: d, isStacked: f, newMobileView: p = !1 }) => {
	let [m, h] = o(), g = () => {
		let e = document.querySelector(".selected-row");
		e && e.focus();
	}, S = (e, t) => {
		l || (c && h(t), s && s(e));
	};
	return i(() => {
		g();
	}, [m]), f && c && p && !r ? /* @__PURE__ */ b("div", {
		className: "mobile-table-rows",
		children: t.map((t, r) => /* @__PURE__ */ x("div", {
			role: "button",
			tabIndex: 0,
			onClick: () => S(t, r),
			onKeyUp: (e) => {
				e.key === "Enter" && (e.preventDefault(), S(t, r));
			},
			className: `usda-table__row-item usda-table__row ${m === r ? "selected-row" : ""} ${d ? `special-hover-color-${d.highlightedColumns}` : ""}`,
			style: {
				height: n,
				display: "table-row"
			},
			children: [t.map((t, n) => {
				if (n < 6) return e[n]?.bodyHeader ? /* @__PURE__ */ b(Y, {
					className: "table-header_body-header",
					stickyFirstColumn: u,
					index: n,
					...t
				}, _()) : /* @__PURE__ */ x("div", {
					className: `usda-table__cell${e[n]?.right ? " usda-table__cell_right" : ""}
                                 ${n === 0 && u ? " stickyColumn" : ""}  ${n === 0 && u ? " stickyColumn" : ""}
                                 ${n === 0 ? "usda-mobile__header" : ""}`,
					children: [e[n] && /* @__PURE__ */ b("div", {
						className: "usda-table__cell-heading-container",
						children: c && /* @__PURE__ */ b("div", {
							className: "usda-table__cell-heading",
							children: e[n].displayName
						})
					}), /* @__PURE__ */ b("div", {
						className: "usda-table__cell-text",
						children: t.type === "a" && n === 0 && f && c ? /* @__PURE__ */ x("a", {
							target: t.props.target,
							rel: t.props.rel,
							href: t.props.href,
							onClick: t.props.onClick,
							children: [
								t.props.children,
								" ",
								/* @__PURE__ */ b(v, { icon: "arrow-right" })
							]
						}) : t
					})]
				}, _());
			}), /* @__PURE__ */ b("div", { children: /* @__PURE__ */ b(rn, {
				row: t,
				columns: e,
				iValue: r,
				atMaxLevel: l
			}) })]
		}, _()))
	}) : /* @__PURE__ */ b(y, { children: t.map((t, i) => {
		let o = i % 2 == 0 ? "" : " usda-table__row_odd";
		return r ? /* @__PURE__ */ b(dt, {
			data: t,
			oddClass: o,
			columns: e,
			divider: a
		}, _()) : /* @__PURE__ */ b("tr", {
			tabIndex: 0,
			onClick: () => S(t, i),
			onKeyUp: (e) => {
				e.key === "Enter" && (e.preventDefault(), S(t, i));
			},
			className: `usda-table__row-item usda-table__row${o} ${m === i ? "selected-row" : ""} ${d ? `special-hover-color-${d.highlightedColumns}` : ""}`,
			style: { height: n },
			children: t.map((t, n) => e[n]?.bodyHeader ? /* @__PURE__ */ b(Y, {
				className: "table-header_body-header",
				stickyFirstColumn: u,
				index: n,
				...t
			}, _()) : /* @__PURE__ */ x("td", {
				className: `usda-table__cell${e[n]?.right ? " usda-table__cell_right" : ""}
                                ${n === 0 && u ? " stickyColumn" : ""} `,
				children: [e[n] && /* @__PURE__ */ b("div", {
					className: "usda-table__cell-heading-container",
					children: c && /* @__PURE__ */ b("div", {
						className: "usda-table__cell-heading",
						children: e[n].displayName
					})
				}), /* @__PURE__ */ b("div", { children: t.type === "a" && n === 0 && f && c ? /* @__PURE__ */ x("a", {
					target: t.props.target,
					rel: t.props.rel,
					href: t.props.href,
					onClick: t.props.onClick,
					children: [
						t.props.children,
						" ",
						/* @__PURE__ */ b(v, { icon: "arrow-right" })
					]
				}) : t })]
			}, _()))
		}, _());
	}) });
};
on.propTypes = an;
// components/table/Table.jsx
var sn = {
	columns: e.arrayOf(e.object).isRequired,
	rows: e.arrayOf(n([e.array, e.object])),
	rowHeight: e.number,
	headerRowHeight: e.number,
	currentSort: r({
		direction: t(["asc", "desc"]),
		field: e.string
	}),
	classNames: e.string,
	updateSort: e.func,
	expandable: e.bool,
	divider: e.string,
	loading: e.bool,
	error: e.bool,
	message: e.oneOfType([e.string, e.object]),
	isStacked: e.bool,
	screenReaderCaption: e.string,
	onClickHandler: e.func,
	isMobile: e.bool,
	stickyFirstColumn: e.bool,
	highlightedColumns: e.object,
	atMaxLevel: e.bool,
	newMobileView: e.bool
}, cn = ({ columns: e, rows: t, rowHeight: n, headerRowHeight: r, currentSort: i, classNames: a = "", updateSort: o, expandable: s, divider: c, loading: l, error: u, message: d, isStacked: f = !1, screenReaderCaption: p, onClickHandler: m, isMobile: h, stickyFirstColumn: v = !1, highlightedColumns: S, atMaxLevel: C = !1, newMobileView: w = !1 }) => {
	let T = f ? "usa-dt-table__stacked" : "", E = e.map((e) => ({
		name: e.displayName + " (ascending)",
		value: e.title,
		onClick: () => {
			o(e.title, "asc");
		}
	})), D = e.map((e) => ({
		name: e.displayName + " (descending)",
		value: e.title,
		onClick: () => {
			o(e.title, "desc");
		}
	})), O;
	return O = l ? /* @__PURE__ */ b("tr", { children: /* @__PURE__ */ b("td", {
		className: "usda-table__message-cell",
		colSpan: e.length,
		children: /* @__PURE__ */ b(J, {})
	}) }) : u ? /* @__PURE__ */ b("tr", { children: /* @__PURE__ */ b("td", {
		className: "usda-table__message-cell",
		colSpan: e.length,
		children: /* @__PURE__ */ b(q, { description: d })
	}) }) : !t || t.length === 0 ? /* @__PURE__ */ b("tr", { children: /* @__PURE__ */ b("td", {
		className: "usda-table__message-cell",
		colSpan: e.length,
		children: /* @__PURE__ */ b(lt, { description: d })
	}) }) : /* @__PURE__ */ b(on, {
		columns: e,
		rows: t,
		rowHeight: n,
		expandable: s,
		divider: c,
		onClickHandler: m,
		isMobile: h,
		stickyFirstColumn: v,
		highlightedColumns: S,
		isStacked: f,
		atMaxLevel: C,
		newMobileView: w
	}), /* @__PURE__ */ x(y, { children: [f && o && /* @__PURE__ */ x("div", {
		className: "usa-dt-table__stacked-picker",
		children: [/* @__PURE__ */ b("label", {
			htmlFor: "stackedTableSort",
			children: "Sort By"
		}), /* @__PURE__ */ b(W, {
			id: "stackedTableSort",
			selectedOption: i.field,
			options: g(E, D)
		})]
	}), f && h ? /* @__PURE__ */ x("div", {
		className: `usda-table ${T} ${a}`,
		children: [
			p && /* @__PURE__ */ b("caption", {
				className: "usa-dt-sr-only",
				children: p
			}),
			S && /* @__PURE__ */ x("colgroup", { children: [/* @__PURE__ */ b("col", { span: S.standardColumns }), /* @__PURE__ */ b("col", {
				span: S.highlightedColumns,
				className: "usda-table__body-special-color"
			})] }),
			/* @__PURE__ */ x("div", {
				className: "usda-table__head",
				children: [/* @__PURE__ */ b("div", {
					className: "usda-table__row",
					style: { height: r },
					children: e.map((e, t) => /* @__PURE__ */ b(Y, {
						currentSort: i,
						updateSort: o,
						stickyFirstColumn: v,
						highlightedColumns: S,
						index: t,
						isMobile: h,
						isStacked: f,
						...e
					}, _()))
				}), /* @__PURE__ */ b("div", {
					className: "usda-table__row",
					children: e.filter((e) => e?.subColumnNames?.length).reduce((e, t) => t?.subColumnNames?.length ? e.concat(t.subColumnNames) : e.concat([{
						...t,
						displayName: "",
						className: "empty-subheader"
					}]), []).map((e, t) => /* @__PURE__ */ b(Y, {
						className: e?.title ? "nested-header" : "empty",
						currentSort: i,
						updateSort: o,
						stickyFirstColumn: v,
						index: t,
						isMobile: h,
						isStacked: f,
						...e
					}, _()))
				})]
			}),
			/* @__PURE__ */ b("div", {
				className: "usda-table__body",
				children: O
			})
		]
	}) : /* @__PURE__ */ x("table", {
		className: `usda-table ${T} ${a}`,
		children: [
			p && /* @__PURE__ */ b("caption", {
				className: "usa-dt-sr-only",
				children: p
			}),
			S && /* @__PURE__ */ x("colgroup", { children: [/* @__PURE__ */ b("col", { span: S.standardColumns }), /* @__PURE__ */ b("col", {
				span: S.highlightedColumns,
				className: "usda-table__body-special-color"
			})] }),
			/* @__PURE__ */ x("thead", {
				className: "usda-table__head",
				children: [/* @__PURE__ */ b("tr", {
					className: "usda-table__row",
					style: { height: r },
					children: e.map((e, t) => /* @__PURE__ */ b(Y, {
						currentSort: i,
						updateSort: o,
						stickyFirstColumn: v,
						highlightedColumns: S,
						index: t,
						...e
					}, _()))
				}), /* @__PURE__ */ b("tr", {
					className: "usda-table__row",
					children: e.filter((e) => e?.subColumnNames?.length).reduce((e, t) => t?.subColumnNames?.length ? e.concat(t.subColumnNames) : e.concat([{
						...t,
						displayName: "",
						className: "empty-subheader"
					}]), []).map((e, t) => /* @__PURE__ */ b(Y, {
						className: e?.title ? "nested-header" : "empty",
						currentSort: i,
						updateSort: o,
						stickyFirstColumn: v,
						index: t,
						...e
					}, _()))
				})]
			}),
			/* @__PURE__ */ b("tbody", {
				className: "usda-table__body",
				children: O
			})
		]
	})] });
};
cn.propTypes = sn;
// components/infoTooltip/TooltipWrapper.jsx
var ln = {
	className: e.string,
	children: e.element,
	tooltipComponent: e.element,
	tooltipPosition: e.string,
	wide: e.bool,
	icon: e.string,
	width: e.number,
	controlledProps: e.shape({
		isControlled: e.bool,
		showTooltip: e.func,
		closeTooltip: e.func,
		isVisible: e.bool
	}),
	offsetAdjustments: e.shape({
		top: e.number,
		right: e.number,
		left: e.number
	}),
	styles: e.object,
	onMouseMoveTooltip: e.func,
	onMouseLeaveTooltip: e.func
}, un = 375, X = ({ className: e = null, children: t = null, tooltipComponent: n = null, tooltipPosition: r = "right", wide: s = !1, icon: c = "", width: l = un, controlledProps: u = {
	isControlled: !1,
	showTooltip: () => {},
	closeTooltip: () => {},
	isVisible: !1
}, offsetAdjustments: d = {
	top: -15,
	right: 0,
	left: 0
}, styles: f = {}, onMouseMoveTooltip: p, onMouseLeaveTooltip: m }) => {
	let [g, y] = o(!1), [S, C] = o(!1), w = a(), T = a(""), E = a({}), D = { info: /* @__PURE__ */ b(v, {
		className: "tooltip__icon",
		icon: "info-circle"
	}) }, O = _("dtui-tt_"), k = () => {
		p ? p() : u.isControlled ? u.showTooltip() : S || C(!0);
	}, j = () => {
		m ? m() : S && C(!1);
	}, M = () => {
		let e = window.innerWidth, { offsetLeft: t, clientWidth: n } = w.current;
		return {
			right: e - t - n,
			left: t,
			total: e
		};
	}, N = () => {
		let { right: e, left: t, total: n } = M(), i = e > t ? e : t;
		return n < 425 ? n - 10 : r === "bottom" ? l : s ? i > 800 ? 700 : i - 5 : l;
	}, P = () => {
		if (Object.keys(f).includes("transform") && w.current) r === "bottom" && (T.current = "bottom"), E.current = { width: N() };
		else if (w.current) {
			let e = N(), { left: t, total: n, right: i } = M(), a = w.current.offsetTop + d.top, o = n < 700;
			if (r === "bottom" || o) T.current = "bottom", E.current = { ...((e, t) => e ? {
				top: `${w.current.clientHeight + w.current.offsetTop + 8}px`,
				widthVar: t,
				left: `${w.current.clientWidth / 2 - 8}px`
			} : {
				...E.current,
				widthVar: t
			})(o, e) };
			else if (r === "right" && i < e) {
				let n = t - e + w.current.clientWidth;
				T.current = "smart-bottom-left", E.current = {
					top: w.current.offsetTop + 16 + w.current.clientHeight,
					left: n + 20,
					width: e
				};
			} else if (r === "left" && t < e) T.current = "smart-bottom-right", E.current = {
				top: w.current.offsetTop + 16 + w.current.clientHeight,
				left: t - 20,
				width: e
			};
			else if (r === "left") {
				let n = t - e;
				T.current = "right", E.current = {
					top: a,
					left: n - 5,
					width: e
				};
			} else {
				let n = t + w.current.clientWidth;
				T.current = "left", E.current = {
					top: a,
					left: n + 5,
					width: e
				};
			}
		}
	}, F = () => {
		u.isControlled ? u.showTooltip() : g || y(!0);
	}, I = () => {
		u.isControlled ? u.closeTooltip() : g && y(!1);
	}, L = u.isControlled && u.isVisible || g || S, R = null;
	return L && (R = /* @__PURE__ */ b("div", {
		className: "tooltip-spacer",
		style: E.current,
		children: /* @__PURE__ */ b("div", {
			className: "tooltip",
			id: "tooltip",
			role: "tooltip",
			onMouseEnter: k,
			onMouseMove: k,
			onMouseLeave: j,
			children: /* @__PURE__ */ x("div", {
				className: "tooltip__interior",
				children: [/* @__PURE__ */ b("div", { className: `tooltip-pointer ${T.current}` }), /* @__PURE__ */ b("div", {
					className: "tooltip__content",
					children: /* @__PURE__ */ b("div", {
						className: "tooltip__message",
						children: n
					})
				})]
			})
		})
	})), i(() => (window.addEventListener("scroll", h(P, 500)), window.addEventListener("resize", h(P, 100)), u.isControlled || document?.getElementById(O)?.addEventListener("mousemove", h(P, 500)), () => {
		window.removeEventListener("scroll", P), window.removeEventListener("resize", P), u.isControlled || document?.getElementById(O)?.addEventListener("mousemove", P);
	}), []), i(() => {
		P();
	}, [w.current]), /* @__PURE__ */ b("div", {
		id: O,
		className: A({
			"tooltip-wrapper": !0,
			[e]: e !== null
		}),
		style: f,
		children: /* @__PURE__ */ x("div", {
			ref: (e) => {
				w.current = e;
			},
			children: [/* @__PURE__ */ x("div", {
				role: "presentation",
				tabIndex: "0",
				className: "tooltip__hover-wrapper",
				onBlur: I,
				onFocus: F,
				onKeyPress: F,
				onMouseEnter: F,
				onMouseLeave: I,
				onClick: F,
				children: [t, c && D[c]]
			}), R]
		})
	});
};
X.propTypes = ln;
// components/infoTooltip/TooltipComponent.jsx
var dn = {
	title: e.string.isRequired,
	children: e.node.isRequired,
	className: e.string,
	textAlign: e.shape({
		title: e.oneOf(["center", "left"]),
		text: e.oneOf(["center", "left"])
	})
}, er = ({ children: e, title: t, className: n = null, textAlign: r = {
	title: "left",
	text: "left"
} }) => /* @__PURE__ */ x("div", {
	className: A({ [n]: n !== null }),
	children: [/* @__PURE__ */ b("h1", {
		className: A("tooltip__title", r.title),
		children: t
	}), /* @__PURE__ */ b("div", {
		className: A("tooltip__text", r.text),
		children: e
	})]
});
er.propTypes = dn;
// helpers/keyboardEventsHelper.js
var tr = (e, t = [], n = [13, 32]) => (r) => {
	n.includes(r.keyCode) && e(...t);
}, 
// components/tabs/Tab.jsx
nr = {
	label: e.string.isRequired,
	internal: e.string,
	labelContent: e.element,
	active: e.bool,
	enabled: e.bool,
	switchTab: e.func,
	className: e.string,
	tooltip: e.object,
	count: e.number,
	tablessStyle: e.bool
}, rr = (e) => {
	let t = a(null), n = () => {
		e.enabled && (t?.current && t.current?.scrollIntoView && t.current?.scrollIntoView({
			behavior: "smooth",
			block: "nearest",
			inline: "center"
		}), e.switchTab(e.internal));
	}, r = tr(n);
	return /* @__PURE__ */ b("div", {
		className: `usa-dt-tab__wrapper${e.enabled ? "" : " disabled"}${e.tablessStyle ? " tabless-tab" : ""}${e.active ? " active" : ""}`,
		children: /* @__PURE__ */ b("div", {
			className: `usa-dt-tab${e.active ? " active" : ""} ${e.className || ""}${e.enabled ? "" : " disabled"}`,
			ref: t,
			onClick: n,
			onKeyDown: r,
			role: "tab",
			title: `Show ${e.label}`,
			"aria-label": `Show ${e.label}`,
			tabIndex: 0,
			disabled: !e.enabled,
			children: /* @__PURE__ */ b("div", {
				className: "usa-dt-tab__content",
				children: /* @__PURE__ */ x("div", {
					className: "usa-dt-tab__label",
					children: [
						/* @__PURE__ */ b("div", {
							className: "usa-dt-tab__label-text",
							children: e.labelContent || e.label
						}),
						e.count >= 0 && /* @__PURE__ */ b("div", {
							"aria-label": `Count of ${V(e.count)} for ${e.label}`,
							className: `count${e.active ? " active" : ""}`,
							children: V(e.count)
						}),
						e.tooltip && /* @__PURE__ */ b(X, {
							tooltipComponent: /* @__PURE__ */ b(er, {
								title: e.label,
								children: e.tooltip
							}),
							icon: "info"
						})
					]
				})
			})
		})
	});
};
rr.propTypes = nr;
// components/tabs/Tabs.jsx
var ir = {
	types: e.arrayOf(e.shape({
		label: e.string.isRequired,
		labelContent: e.element,
		internal: e.string.isRequired,
		count: e.number,
		disabled: e.bool,
		tooltip: e.element
	})).isRequired,
	active: e.string.isRequired,
	switchTab: e.func.isRequired,
	tabsClassName: e.string,
	tablessStyle: e.bool
}, ar = ({ types: e, active: t, switchTab: n, tabsClassName: r, tablessStyle: i }) => {
	let a = e.map((e) => /* @__PURE__ */ l(rr, {
		...e,
		active: t === e.internal,
		switchTab: n,
		key: `table-type-item-${e.internal}`,
		enabled: !e.disabled,
		className: r,
		tooltip: e.tooltip,
		tablessStyle: i
	}));
	return /* @__PURE__ */ x("div", {
		className: `usa-dt-tab-list${i ? " tabless-tabs" : ""}`,
		role: "tablist",
		children: [
			!i && /* @__PURE__ */ b("div", { className: "usa-dt-tab-list__border-pre-filler" }),
			a,
			/* @__PURE__ */ b("div", { className: "usa-dt-tab-list__border-post-filler" })
		]
	});
};
ar.propTypes = ir;
// components/messages/ComingSoon.jsx
var or = ({ className: e }) => /* @__PURE__ */ b(K, {
	className: `coming soon ${e}`,
	title: "Coming Soon",
	description: "This feature is currently under development."
}), 
// helpers/informationBoxesHelper.js
sr = (e, t, n) => {
	if (e !== 0 && !e) return null;
	let r = t ? ((e) => d.formatMoney(e, F))(e) : V(e);
	if (Math.abs(e) > I.MILLION) {
		let i = B(e);
		r = `${t ? z(e / i.unit, 2) : H(e / i.unit, 2)} ${n ? m(i.longLabel) : i.unitLabel}`;
	}
	return r;
}, cr = {
	2: "two",
	3: "three",
	4: "four"
}, 
// components/InformationBoxes.jsx
lr = { boxes: e.arrayOf(e.shape({
	type: e.string.isRequired,
	title: e.oneOfType([e.string, e.element]),
	amount: e.oneOfType([e.number, e.string]),
	isMonetary: e.bool,
	isString: e.bool,
	subtitle: e.string,
	subtitleBottom: e.string,
	isLoading: e.bool
})) }, ur = ({ boxes: e }) => {
	let [t, n] = o(window.innerWidth > 1200), r = h(() => n(window.innerWidth > 1200));
	return i(() => (r(), window.addEventListener("resize", r), () => window.removeEventListener("resize", r)), []), /* @__PURE__ */ b("div", {
		className: `usa-dt-information-boxes ${cr[e.length]}-boxes`,
		children: e.map((e) => /* @__PURE__ */ b("div", {
			className: "usa-dt-information-box",
			children: /* @__PURE__ */ b("div", {
				className: "usa-dt-information-box__divider",
				children: /* @__PURE__ */ x("div", {
					className: `usa-dt-information-box__content${e.subtitle ? " with-subtitle" : ""}`,
					children: [
						/* @__PURE__ */ b("div", {
							className: "usa-dt-information-box__title",
							children: e.title
						}),
						e.subtitle && /* @__PURE__ */ b("div", {
							className: "usa-dt-information-box__subtitle",
							children: e.subtitle
						}),
						/* @__PURE__ */ x("div", {
							className: `usa-dt-information-box__amount${e.isLoading ? " loading" : ""}`,
							children: [
								e.isLoading && /* @__PURE__ */ b("div", { className: "dot-pulse" }),
								!e.isLoading && e.isString ? e.amount : "",
								!e.isLoading && !e.isString && sr(e.amount, e.isMonetary, t)
							]
						}),
						e.subtitleBottom && /* @__PURE__ */ b("div", {
							className: "usa-dt-information-box__subtitle-bottom",
							children: e.subtitleBottom
						})
					]
				})
			})
		}, e.type))
	});
};
// components/SectionHeader.jsx
function dr({ icon: e, title: t, overLine: n, description: r, titleTooltip: i, descTooltip: a }) {
	return /* @__PURE__ */ x("div", {
		className: "usda-section-title__sectionHeader",
		children: [
			e && s.cloneElement(e, { className: "usda-section-title__title-icon" }),
			/* @__PURE__ */ x("div", {
				className: "usda-section-title__header",
				children: [n && /* @__PURE__ */ b("strong", {
					className: "usda-section-title__overline",
					children: n
				}), /* @__PURE__ */ x("div", {
					className: "usda-section-title__title",
					children: [/* @__PURE__ */ b("h3", { children: t }), i.component && /* @__PURE__ */ b(X, {
						tooltipComponent: i.component,
						icon: "info",
						className: `${n ? "has-overline" : ""}`,
						...i.props
					})]
				})]
			}),
			r && s.cloneElement(r, { className: "usda-section-title__desc has-overline" }),
			a.component && /* @__PURE__ */ b(X, {
				tooltipComponent: a.component,
				icon: "info",
				tooltipPosition: "left",
				...a.props
			})
		]
	});
}
ur.propTypes = lr, dr.propTypes = {
	icon: e.element,
	title: e.string.isRequired,
	overLine: e.string,
	description: e.element,
	titleTooltip: e.shape({
		component: e.oneOfType([e.element, e.bool]),
		props: e.object
	}),
	descTooltip: e.shape({
		component: e.oneOfType([e.element, e.bool]),
		props: e.object
	})
};
// components/SectionWrapper.jsx
var ei = {
	isControlled: !1,
	toggleExpand: () => {},
	isExpanded: !1
}, ti = ({ title: e, icon: t, children: n, id: r = "", classNames: i = "", isCollapsible: a = !1, isComingSoon: s = !1, controlledProps: c = ei, defaultExpandedState: l = !0, overLine: u = "", titleTooltip: d = {
	tooltip: null,
	tooltipProps: {}
}, descTooltip: f = {
	component: null,
	props: {}
}, description: p }) => {
	let [m, h] = o(l), g = () => {
		c.isControlled ? c.toggleExpand() : h(!m);
	}, _ = m || c.isControlled && c.isExpanded || !a;
	return /* @__PURE__ */ x("section", {
		id: r,
		className: `usda-section__container${i ? ` ${i}` : ""}`,
		children: [
			/* @__PURE__ */ x("div", {
				className: "usda-section-title__container",
				children: [/* @__PURE__ */ b(dr, {
					icon: t,
					title: e,
					overLine: u,
					description: p,
					titleTooltip: d,
					descTooltip: f
				}), a && /* @__PURE__ */ b(v, {
					"aria-label": "usda-section-title__expand-icon",
					tabIndex: 0,
					onKeyDown: tr(g),
					className: "usda-section-title__expand-icon",
					onClick: g,
					size: "2x",
					icon: m || c.isControlled && c.isExpanded ? "chevron-up" : "chevron-down"
				})]
			}),
			/* @__PURE__ */ b("hr", {}),
			s && _ && /* @__PURE__ */ b(or, {}),
			_ && !s && n
		]
	});
};
ti.propTypes = {
	icon: e.element.isRequired,
	children: e.element.isRequired,
	title: e.string.isRequired,
	defaultExpandedState: e.bool,
	overLine: e.string,
	controlledProps: e.shape({
		isControlled: e.bool.isRequired,
		toggleExpand: e.func.isRequired,
		isExpanded: e.bool.isRequired
	}),
	description: e.element,
	titleTooltip: e.shape({
		component: e.element,
		props: e.object
	}),
	descTooltip: e.shape({
		component: e.element,
		props: e.object
	}),
	isCollapsible: e.bool,
	isComingSoon: e.bool,
	classNames: e.string,
	id: e.string
};
// components/Carousel.jsx
var ni = { items: e.arrayOf(e.element) }, ri = ({ items: e }) => {
	let [t, n] = o(1), [r, s] = o(!1), l = a(null), u = a(0), d = a(_()), f = a(null), p = a(null), m = (e) => n(e), h = () => m(t);
	i(() => (window.addEventListener("resize", h), () => window.removeEventListener("resize", h)), []);
	let g = () => {
		let t = p.current.offsetWidth, n = Math.round(u.current * -1 / t) + 1;
		return n > e.length ? 1 : n < 1 ? e.length : n;
	};
	i(() => {
		r || m(g());
	}, [r]), i(() => {
		if (f.current && p.current) {
			let e = p.current.offsetWidth, n = (t - 1) * e * -1;
			u.current = n, f.current.style.transform = `translate(${n}px, 0px)`;
		}
	});
	let v = () => s(!0), y = () => {
		l.current = null, s(!1);
	}, S = () => y(), C = (e) => {
		let t = e - l.current;
		l.current = e, u.current += t, f.current.style.transform = `translate(${u.current}px, 0px)`;
	}, w = (e) => {
		if (!r || !e.touches || !e.touches.length || !f) return;
		let t = e.touches[0];
		l.current === null ? l.current = t.pageX : C(t.pageX);
	}, T = (e) => {
		e.preventDefault(), s(!0);
	}, E = () => {
		r && y();
	}, D = (e) => {
		r && (l.current === null ? l.current = e.pageX : C(e.pageX));
	}, O = (e) => {
		e.preventDefault(), m(parseInt(e.target.value, 10));
	};
	return /* @__PURE__ */ x("div", {
		className: "usa-dt-carousel",
		"aria-describedby": `${d.current}-instructions`,
		children: [
			/* @__PURE__ */ x("div", {
				id: `${d.current}-instructions`,
				className: "usa-dt-carousel__instructions",
				"aria-live": "polite",
				children: [
					"An image carousel containing ",
					`${e.length} item${e.length === 1 ? "" : "s"}`,
					", with item ",
					t,
					" shown."
				]
			}),
			/* @__PURE__ */ b("div", {
				className: "usa-dt-carousel-content",
				children: /* @__PURE__ */ b("div", {
					className: "usa-dt-carousel-item",
					onTouchStart: v,
					onTouchMove: w,
					onTouchEnd: S,
					onTouchCancel: S,
					onMouseDown: T,
					onMouseUp: E,
					onMouseLeave: E,
					onMouseMove: D,
					role: "presentation",
					ref: p,
					children: /* @__PURE__ */ b("div", {
						className: `usa-dt-carousel-item__list ${r ? "usa-dt-carousel-item__list_dragging" : ""}`,
						"aria-live": "polite",
						ref: f,
						children: e.map((e, n) => /* @__PURE__ */ b("div", {
							className: "usa-dt-carousel-item__list-item",
							"aria-hidden": t !== n + 1,
							tabIndex: -1,
							children: c(e, { className: "usa-dt-carousel-item__item" })
						}, `${n}-the-list-item`))
					})
				})
			}),
			/* @__PURE__ */ b("div", {
				className: "usa-dt-carousel-pager",
				children: /* @__PURE__ */ b("div", {
					className: "usa-dt-carousel-pager__list",
					role: "menu",
					"aria-label": "Pagination controls for carousel items",
					children: e.map((e, n) => /* @__PURE__ */ b("button", {
						className: `usa-dt-carousel-pager__dot-button ${n + 1 === t ? "usa-dt-carousel-pager__dot-button_active" : ""}`,
						value: n + 1,
						onClick: O,
						"aria-label": `Skip to carousel item ${n + 1}`,
						"aria-checked": n + 1 === t,
						role: "menuitemradio",
						children: /* @__PURE__ */ b("div", { className: "usa-dt-carousel-pager__dot-decorator" })
					}, `${n}-list-item`))
				})
			})
		]
	});
};
ri.propTypes = ni;
// helpers/inPageNavHelper.js
var ii = (e, t) => {
	let n = !1, r = !1, i = [...e?.childNodes], a = i[0]?.getBoundingClientRect(), o = i[i.length - 1]?.getBoundingClientRect();
	return (a.left < 0 || e.scrollLeft > 0) && (n = !0), (o.right > e.clientWidth + t || o.right > e.scrollWidth) && (r = !0), {
		left: n,
		right: r
	};
}, ai = (e) => {
	let t = [];
	return e.childNodes.forEach((e) => {
		let n = e.getBoundingClientRect();
		t.push({
			name: e.innerHTML,
			originalLeftOffset: n.left,
			width: n.width
		});
	}), t;
}, oi = (e) => {
	e.current.querySelector("ul").scrollTo({
		left: "0",
		behavior: "smooth"
	});
}, 
// components/InPageNav.jsx
si = {
	sections: e.array,
	activeSection: e.string,
	jumpToSection: e.func,
	detectActiveSection: e.oneOfType([e.bool, e.func]),
	pageName: e.string
}, ci = (e) => {
	let { sections: t, jumpToSection: n, pageName: r, detectActiveSection: s } = e, [c, l] = o(e.activeSection), [d, f] = o(window.innerWidth), [p, m] = o(null), [g, _] = o([]), [y, S] = o(!1), [C, w] = o(!1), [T, E] = o(32), [D, O] = o(window.innerWidth < 992), k = a(null), [A, j] = o([]), M = () => {
		let { left: e, right: t } = ii(k?.current?.querySelector("ul"), T);
		S(e), w(t);
	}, N = u((e) => {
		e.stopPropagation(), M();
	}), P = u((e) => {
		e.stopPropagation();
		let t = k.current.querySelector("ul"), n = [...t.childNodes], r = {
			name: "",
			index: 0
		};
		n.find((e, n) => {
			let i = e.getBoundingClientRect();
			if (i.left > 0 && i.right < t.clientWidth) return r.name = e.querySelector("a").innerHTML, r.index = n, n;
		});
		let i = r.index;
		if (i + 2 < g.length) {
			let e = t.scrollLeft - t.clientWidth + 20 + g[i + 1].width + g[i + 2].width;
			t.scrollTo({
				left: e,
				behavior: "smooth"
			});
		} else oi(k);
	}), F = u((e) => {
		if (e.stopPropagation(), g) {
			let e = k.current.querySelector("ul"), t = [...e.childNodes], n = {
				name: "",
				index: 0
			};
			t.find((t, r) => {
				let i = t.getBoundingClientRect(), a = e.clientWidth;
				if (i.right > a && i.left > T / 2) return n.name = t.querySelector("a").innerHTML, n.index = r, r;
			});
			let r = n.index;
			if (r - 2 >= 0) {
				let t = g[r - 2]?.originalLeftOffset;
				if (t) {
					let n = t + T / 2;
					e.scrollTo({
						left: n,
						behavior: "smooth"
					});
				}
			} else oi(k);
		}
	}), I = u(() => {
		let e = k.current.querySelector("ul"), t = ai(e);
		m(e), _(t);
	}), L = u((e, t) => {
		e.key === "Enter" && (t === "left" && P(e), t === "right" && F(e));
	}), R = () => {
		let e = window.innerWidth;
		d !== e && f(e), O(d < 992), 992 < d && d <= 1200 && E(52), 1200 < d && d <= 1640 && E(72), 1640 < d && E(192), M();
	};
	i(() => (I(), R(), window.addEventListener("resize", () => R()), () => window.removeEventListener("resize", () => R())), []), i(() => (M(), p?.addEventListener("scrollend", (e) => N(e)), () => p?.removeEventListener("scrollend", (e) => N(e))), [p]);
	let z = h(() => {
		let e = t.map((e) => {
			let t = e.section, n = document.getElementById(`${r}-${t}`);
			if (!n) return null;
			let i = document.querySelector(".usda-page-header")?.offsetHeight || 0, a = n.offsetTop - i;
			return {
				section: t,
				top: a,
				bottom: n.offsetHeight + a - i
			};
		});
		j(e);
	}, 100), B = h(() => {
		let e = window.pageYOffset || document.documentElement.scrollTop, t = e + window.innerHeight, n = c, r = !1, i = [], a = e + 30, o = t - 30;
		if (A.forEach((e, t) => {
			if (e.top <= o && e.bottom >= a) {
				let n = e.bottom - e.top, s = (Math.min(e.bottom, o) - Math.max(a, e.top)) / n;
				i.push({
					section: e.section,
					amount: s
				}), t === A.length - 1 && (r = !0);
			} else t === A.length - 1 && e.top <= a && (r = !0, i.push({
				section: e.section,
				amount: 1
			}));
		}), i.length > 0 && (n = i[0].section, i[0].amount < .15 && i.length > 1 && (n = i[1].section)), r && i.length > 1) {
			let e = i[i.length - 1];
			i[i.length - 2].amount < .5 && e.amount === 1 && (n = e.section);
		}
		n !== c && l(n);
	}, 100);
	return i(() => {
		s && A.length === 0 && z();
		let e = () => {
			z(), s && B();
		};
		return window.addEventListener("scroll", e), window.addEventListener("resize", z), () => {
			window.removeEventListener("scroll", e), window.removeEventListener("resize", z);
		};
	}, [
		s,
		z,
		B,
		A.length
	]), /* @__PURE__ */ b("div", {
		className: "usda-in-page-nav__container",
		children: /* @__PURE__ */ x("nav", {
			ref: k,
			className: `usda-in-page-nav__wrapper ${y && !D ? "left-fade-effect" : ""} ${C ? "right-fade-effect" : ""} `,
			children: [
				y && !D && /* @__PURE__ */ b("div", {
					"aria-label": "In-page navigation left paginator",
					title: "In-page navigation left paginator",
					className: "usda-in-page-nav__paginator left",
					tabIndex: "0",
					role: "button",
					onKeyDown: (e) => L(e, "left"),
					onClick: (e) => P(e),
					children: /* @__PURE__ */ b(v, {
						icon: "chevron-left",
						alt: "Back"
					})
				}),
				/* @__PURE__ */ b("ul", { children: t.map((e) => /* @__PURE__ */ b("li", {
					className: `usda-in-page-nav__element ${e.section === c ? "active" : ""}`,
					children: /* @__PURE__ */ b("a", {
						role: "button",
						tabIndex: "0",
						onKeyDown: (t) => t.key === "Enter" ? n(e.section) : "",
						onClick: () => n(e.section),
						children: e.label
					}, `in-page-nav-link-${e.label}`)
				}, `in-page-nav-li-${e.label}`)) }),
				C && !D && /* @__PURE__ */ b("div", {
					"aria-label": "In-page navigation right paginator",
					title: "In-page navigation right paginator",
					className: "usda-in-page-nav__paginator right",
					tabIndex: "0",
					role: "button",
					onKeyDown: (e) => L(e, "right"),
					onClick: (e) => F(e),
					children: /* @__PURE__ */ b(v, {
						icon: "chevron-right",
						alt: "Forward"
					})
				})
			]
		})
	});
};
ci.propTypes = si;
// components/PageHeader.jsx
var li = ({ title: e, overLine: t = "", toolBar: n = [], backgroundColor: r = "#1a4480", pageName: i, sections: a, activeSection: o, jumpToSection: c, inPageNav: l = !1 }) => /* @__PURE__ */ x("section", {
	className: "usda-page-header usda-page-header--sticky",
	style: { backgroundColor: r },
	children: [/* @__PURE__ */ x("div", {
		className: "usda-page-header__container",
		children: [
			/* @__PURE__ */ x("div", {
				className: "usda-page-header__mobile-top",
				children: [
					/* @__PURE__ */ x("div", {
						className: "usda-page-header__header",
						children: [t && /* @__PURE__ */ b("strong", {
							className: "usda-page-header__overline",
							children: t
						}), /* @__PURE__ */ b("div", {
							className: "usda-page-header__title",
							children: /* @__PURE__ */ b("h1", { children: e })
						})]
					}),
					(() => {
						let e = n?.find((e) => e?.type.displayName === "Share Icon");
						return e ? s.cloneElement(e) : null;
					})(),
					(() => {
						let e = n?.find((e) => e?.type.displayName === "ATDButton");
						return e ? s.cloneElement(e) : null;
					})()
				]
			}),
			/* @__PURE__ */ b("hr", {}),
			n?.length > 0 && /* @__PURE__ */ b("div", {
				className: "usda-page-header__toolbar",
				children: n.map((e) => {
					let t = `${e.props?.className} ${e.props?.classNames}`, n = `${e.props?.classNames}`;
					return t ? s.cloneElement(e, { className: `${t} toolbar__item` }) : n ? s.cloneElement(e, { classNames: `${n} toolbar__item` }) : s.cloneElement(e, {
						className: "toolbar__item",
						classNames: "toolbar__item"
					});
				})
			})
		]
	}), l && /* @__PURE__ */ b(ci, {
		detectActiveSection: !0,
		pageName: i,
		sections: a,
		activeSection: o,
		jumpToSection: c
	})]
});
li.propTypes = {
	stickyBreakPoint: e.number,
	overLine: e.string,
	title: e.string.isRequired,
	toolBar: e.arrayOf(e.element),
	pageName: e.string,
	sections: e.array,
	activeSection: e.string,
	jumpToSection: e.func
};
// components/DownloadIconButton.jsx
var ui = {
	onClick: e.func.isRequired,
	downloadInFlight: e.bool,
	tooltipComponent: e.element,
	isEnabled: e.bool,
	tooltipPosition: e.string
}, di = ({ onClick: e, downloadInFlight: t, tooltipComponent: n = null, tooltipPosition: r = "left", isEnabled: i = !0, backgroundColor: a = "#1a4480" }) => {
	let o = (n) => {
		n.preventDefault(), !t && i && e();
	}, s = t || !i ? " disabled" : "", c = t ? "Preparing Download..." : "Download", l = t ? k : D;
	return n ? /* @__PURE__ */ b(X, {
		className: `usda-download-btn${s}`,
		tooltipPosition: r,
		tooltipComponent: n,
		children: /* @__PURE__ */ x("button", {
			type: "button",
			role: "presentation",
			className: "usda-button",
			title: c,
			disabled: t || !i,
			onClick: o,
			style: { backgroundColor: a },
			tabIndex: i ? 0 : -1,
			children: [/* @__PURE__ */ b(v, {
				icon: l,
				spin: t,
				color: "#dfe1e2"
			}), /* @__PURE__ */ b("span", {
				style: { color: "#dfe1e2" },
				children: c
			})]
		})
	}) : /* @__PURE__ */ b("div", {
		className: `usda-download-btn${s}`,
		children: /* @__PURE__ */ x("button", {
			type: "button",
			className: "usda-button",
			title: c,
			"aria-label": c,
			disabled: t,
			onClick: o,
			style: { backgroundColor: a },
			tabIndex: i ? 0 : -1,
			"aria-hidden": !i,
			children: [/* @__PURE__ */ b(v, {
				icon: l,
				spin: t
			}), /* @__PURE__ */ b("span", { children: c })]
		})
	});
};
di.displayName = "Download Icon Button", di.propTypes = ui;
// helpers/fiscalYearHelper.js
var ea = 2008, ta = (e = ea, t) => [...Array(t - e)].reduce((t, n, r) => (t.push(e + r + 1), t), [e]).sort((e, t) => t - e), 
// components/FiscalYearPicker.jsx
na = (e, t) => Number.isInteger(e) ? t - e : parseInt(t, 10) - parseInt(e, 10), ra = ({ backgroundColor: e, latestFy: t, selectedFy: n = 2020, earliestFy: r = 2017, options: i = [], handleFyChange: a = () => {}, sortFn: o = na }) => /* @__PURE__ */ x("div", {
	className: "usda-fy-picker__container",
	children: [/* @__PURE__ */ b(W, {
		backgroundColor: e,
		className: "usda-fy-picker",
		icon: /* @__PURE__ */ b(v, {
			icon: j,
			size: "xs",
			alt: "FY Loading ..."
		}),
		selectedOption: i.length ? i.find((e) => e?.value === n || e.value === parseInt(n, 10))?.name || "--" : `FY ${n}`,
		sortFn: o,
		options: i.length ? i.map((e) => ({
			...e,
			onClick: a
		})) : t ? ta(r, t).map((e) => ({
			name: `FY ${e}`,
			value: `${e}`,
			onClick: a
		})) : [{
			name: "Loading fiscal years...",
			value: null,
			onClick: () => {}
		}]
	}), /* @__PURE__ */ b("span", { children: "Fiscal Year" })]
});
ra.displayName = "Fiscal Year Picker", ra.propTypes = {
	backgroundColor: e.string,
	selectedFy: e.oneOfType([e.number, e.string]),
	earliestFy: e.number,
	latestFy: e.number,
	options: e.arrayOf(e.shape({
		name: e.oneOfType([e.string, e.number]),
		value: e.oneOfType([e.string, e.number])
	})),
	handleFyChange: e.func,
	sortFn: e.func
};
// helpers/socialShare.jsx
var Z = ({ icon: e, title: t }) => /* @__PURE__ */ x(y, { children: [/* @__PURE__ */ b(v, {
	icon: e,
	color: "#555",
	size: "sm"
}), /* @__PURE__ */ b("span", { children: t })] }), ia = [
	{
		component: /* @__PURE__ */ b(Z, {
			icon: O,
			title: "Copy link"
		}),
		name: "copy"
	},
	{
		component: /* @__PURE__ */ b(Z, {
			icon: E,
			title: "Email"
		}),
		name: "email"
	},
	{
		component: /* @__PURE__ */ b(({ title: e }) => /* @__PURE__ */ x(y, { children: [/* @__PURE__ */ b("svg", {
			className: "share-dropdown__twitter-logo",
			width: "1200",
			height: "1227",
			viewBox: "0 0 1200 1227",
			fill: "none",
			style: {
				width: "14px",
				height: "14px"
			},
			children: /* @__PURE__ */ b("path", {
				d: "M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z",
				fill: "#5b616b"
			})
		}), /* @__PURE__ */ b("span", { children: e })] }), { title: "X (Twitter)" }),
		name: "twitter"
	},
	{
		component: /* @__PURE__ */ b(Z, {
			icon: M,
			title: "Facebook"
		}),
		name: "facebook"
	},
	{
		component: /* @__PURE__ */ b(Z, {
			icon: N,
			title: "LinkedIn"
		}),
		name: "linkedin"
	},
	{
		component: /* @__PURE__ */ b(Z, {
			icon: P,
			title: "Reddit"
		}),
		name: "reddit"
	}
], 
// components/ShareIcon.jsx
aa = {
	url: e.string.isRequired,
	classNames: e.string,
	onShareOptionClick: e.func.isRequired,
	includedDropdownOptions: e.arrayOf(e.string),
	colors: e.object,
	dropdownDirection: e.string,
	downloadInFlight: e.bool,
	isEnabled: e.bool,
	noShareText: e.bool,
	keepText: e.bool,
	pickerButtonClassNames: e.string,
	pickerListClassNames: e.string
}, oa = ({ includedDropdownOptions: e = [], classNames: t = "", url: n = "", onShareOptionClick: r = () => {}, colors: a = {
	color: "#dfe1e2",
	backgroundColor: "#1a4480",
	confirmationBackgroundColor: "#f1f1f1"
}, dropdownDirection: s = "left", downloadInFlight: c, isEnabled: l = !0, noShareText: u, keepText: d = !1, pickerButtonClassNames: p = "", pickerListClassNames: m = "" }) => {
	let [h, g] = o(!1), _ = f(() => g(!1), 1750), y = c || !l ? " disabled" : "", S = () => {
		Array.from(document.querySelectorAll(".js-dtui-url-for-share-icon")).forEach((e) => {
			if (e.value.includes(n)) return e.select();
		}), document.execCommand("copy"), g(!0), r("copy");
	}, C = ia.filter(({ name: t }) => !e.length || e.includes(t)).map((e) => e.name === "copy" ? {
		...e,
		onClick: S
	} : {
		...e,
		onClick: () => r(e.name)
	});
	return i(() => (h && _(), _.cancel), [h]), /* @__PURE__ */ x("div", {
		className: `${t ? `usda-share-icon${y} ${t}` : `usda-share-icon${y}`}`,
		children: [
			/* @__PURE__ */ b("input", {
				"aria-label": "Share Input Link",
				type: "text",
				className: "js-dtui-url-for-share-icon text",
				style: {
					position: "absolute",
					right: "9999px",
					opacity: 0
				},
				value: n,
				readOnly: !0
			}),
			/* @__PURE__ */ b(W, {
				buttonClassNames: p,
				pickerListClassNames: m,
				dropdownDirection: s,
				options: C,
				selectedOption: "copy",
				backgroundColor: a.backgroundColor,
				notEnabled: c || !l,
				sortFn: () => 1,
				children: /* @__PURE__ */ b(v, {
					icon: "share-alt",
					size: "lg",
					color: a.color
				})
			}),
			!u && /* @__PURE__ */ b("span", {
				className: `usda-share-icon__share-text ${d ? "keep-text" : ""}`,
				children: "Share"
			}),
			h && /* @__PURE__ */ x("div", {
				className: `copy-confirmation ${d ? "keep-text" : ""}`,
				style: { backgroundColor: a.confirmationBackgroundColor },
				children: [
					/* @__PURE__ */ b(v, { icon: T }),
					" ",
					"Copied!"
				]
			})
		]
	});
};
oa.propTypes = aa, oa.displayName = "Share Icon";
// helpers/pageHeaderHelper.js
var sa = (e, t = 0) => {
	let [n, r] = o(0), [i, a] = o(!1);
	return [
		i,
		n,
		a,
		h(() => {
			let e = window.scrollY || document.documentElement.scrollTop;
			t && e >= t && !i || !t && e >= n && !i ? a(!0) : (e <= t || e <= n) && a(!1);
		}, 100),
		h(() => {
			let t = e.current ? e.current.offsetTop : 0;
			r(t);
		}, 100)
	];
}, 
// helpers/flexGridHelper.js
Q = (e) => e.map((e) => e && e.trim()).filter((e) => e).join(" ");
// components/flexGrid/FlexGridContainer.jsx
function ca({ children: e, className: t, ...n }) {
	return /* @__PURE__ */ b("div", {
		className: Q(["usa-dt-flex-grid__container", t]),
		...n,
		children: e
	});
}
ca.propTypes = {
	children: e.node.isRequired,
	className: e.string
};
// components/flexGrid/FlexGridRow.jsx
var la = ({ children: e, className: t, hasGutter: n = !1, gutterSize: r, ...i }) => {
	let a = n ? "usa-dt-flex-grid__gutter" : "", o = A({
		"usa-dt-flex-grid__gutter-sm": r === "sm",
		"usa-dt-flex-grid__gutter-lg": r === "lg"
	});
	return /* @__PURE__ */ b("div", {
		className: Q([
			"usa-dt-flex-grid__row",
			a,
			o,
			t
		]),
		...i,
		children: e
	});
};
la.propTypes = {
	children: e.node.isRequired,
	className: e.string,
	hasGutter: e.bool,
	gutterSize: e.oneOf(["sm", "lg"])
};
// components/flexGrid/FlexGridCol.jsx
var ua = ({ children: e, className: t, desktopxl: n, desktop: r, mobile: i, tablet: a, width: o, ...s }) => {
	let c = Q([...[
		[null, o],
		["desktopxl", n],
		["desktop", r],
		["tablet", a],
		["mobile", i]
	].map(([e, t]) => t === void 0 ? "" : t.span !== void 0 && t.offset !== void 0 ? Q([`${e ? `${e}:` : ""}usa-dt-flex-grid__col-${t.span}`, `${e ? `${e}:` : ""}usa-dt-flex-grid__offset-${t.offset}`]) : t.order === void 0 ? `${e ? `${e}:` : ""}usa-dt-flex-grid__col-${t}` : Q([`${e ? `${e}:` : ""}usa-dt-flex-grid__col-${t.span}`, `${e ? `${e}:` : ""}usa-dt-flex-grid__order-${t.order}`])), t]);
	return /* @__PURE__ */ b("div", {
		className: c || "usa-dt-flex-grid__col",
		...s,
		children: e
	});
};
ua.propTypes = {
	children: e.node,
	className: e.string,
	desktopxl: e.oneOfType([
		e.number,
		e.oneOf(["auto", "fill"]),
		e.shape({
			span: e.oneOfType([e.number, e.oneOf(["auto", "fill"])]),
			offset: e.oneOfType([e.number, e.string]),
			order: e.oneOfType([e.number, e.oneOf(["first", "last"])])
		})
	]),
	desktop: e.oneOfType([
		e.number,
		e.oneOf(["auto", "fill"]),
		e.shape({
			span: e.oneOfType([e.number, e.oneOf(["auto", "fill"])]),
			offset: e.oneOfType([e.number, e.string]),
			order: e.oneOfType([e.number, e.oneOf(["first", "last"])])
		})
	]),
	tablet: e.oneOfType([
		e.number,
		e.oneOf(["auto", "fill"]),
		e.shape({
			span: e.oneOfType([e.number, e.oneOf(["auto", "fill"])]),
			offset: e.oneOfType([e.number, e.string]),
			order: e.oneOfType([e.number, e.oneOf(["first", "last"])])
		})
	]),
	mobile: e.oneOfType([
		e.number,
		e.oneOf(["auto", "fill"]),
		e.shape({
			span: e.oneOfType([e.number, e.oneOf(["auto", "fill"])]),
			offset: e.oneOfType([e.number, e.string]),
			order: e.oneOfType([e.number, e.oneOf(["first", "last"])])
		})
	]),
	width: e.oneOfType([
		e.number,
		e.oneOf(["auto", "fill"]),
		e.shape({
			span: e.oneOfType([e.number, e.oneOf(["auto", "fill"])]),
			offset: e.oneOfType([e.number, e.string]),
			order: e.oneOfType([e.number, e.oneOf(["first", "last"])])
		})
	])
};
// components/cards/CardContainer.jsx
var da = {
	variant: e.string,
	size: e.string,
	fill: e.string,
	height: e.oneOfType([e.string, e.number]),
	onClick: e.func,
	onKeyUp: e.func,
	className: e.oneOfType([e.string, e.object])
}, eo = ({ variant: e = "", size: t = "md", children: n, fill: r, height: i, className: a = "", onClick: o, onKeyUp: s }) => /* @__PURE__ */ b("div", {
	className: `card-column ${a}`,
	onClick: o,
	role: "presentation",
	tabIndex: "0",
	onKeyUp: s,
	children: /* @__PURE__ */ b("div", {
		className: `${e} ${t} card-container`,
		style: {
			backgroundColor: `${r}`,
			height: `${i}`
		},
		children: n
	})
});
eo.propTypes = da;
// components/cards/CardBody.jsx
var to = {
	overline: e.string,
	headline: e.oneOfType([
		e.string,
		e.object,
		e.node
	]),
	subhead: e.string,
	text: e.oneOfType([e.string, e.object]),
	variant: e.string,
	children: e.oneOfType([
		e.string,
		e.object,
		e.node
	]),
	imageContainerHeight: e.string,
	customClassName: e.string,
	onClick: e.func
}, no = ({ overline: e, headline: t, onClick: n, subhead: r, text: i, variant: a = "", children: o, imageContainerHeight: s, customClassName: c = "" }) => /* @__PURE__ */ x("div", {
	className: `card__body ${a} ${c}`,
	style: { height: s ? `calc(100% - ${s} - 12px)` : "" },
	children: [
		e && /* @__PURE__ */ b("div", {
			className: "overline",
			children: e
		}),
		t && /* @__PURE__ */ b("div", { children: /* @__PURE__ */ b("div", {
			className: "headline",
			onClick: n,
			children: t
		}) }),
		r && /* @__PURE__ */ b("div", {
			className: "subhead",
			children: r
		}),
		i && /* @__PURE__ */ b("div", {
			className: "text",
			children: i
		}),
		o
	]
});
no.propTypes = to;
// helpers/socialShareHelper.js
var ro = /* @__PURE__ */ new Set([
	"redirect",
	"redirect_url",
	"next",
	"url",
	"return",
	"returnurl",
	"return_url",
	"goto",
	"destination",
	"dest",
	"forward",
	"user",
	"username",
	"user_name",
	"password",
	"login"
]), io = (e) => {
	if (typeof e != "string" || e.trim() === "") return null;
	let t = e.trim().replace(/\p{Cf}/gu, ""), n;
	try {
		n = new URL(t);
	} catch {
		return null;
	}
	return n;
}, ao = (e, t = !0) => {
	let n = io(e);
	return !n || n.protocol !== "https:" || !n.hostname || n.hostname.trim() === "" ? null : (t && n.search && (n.search = n.search.slice(1).split("&").filter((e) => {
		let [t] = new URLSearchParams(e);
		if (!t) return !0;
		let [n, r] = t;
		return !(ro.has(n.toLowerCase()) && !((e) => io(e) ? e.startsWith("https://www.usaspending.gov/") : !1)(r));
	}).join("&")), n.href);
}, 
// components/cards/CardHero.jsx
oo = {
	img: e.string,
	fill: e.string,
	variant: e.string,
	imageContainerHeight: e.string,
	thumbnail: e.bool,
	children: e.element,
	onClick: e.func
}, so = (e) => {
	if (typeof e != "string") return;
	let t = e.trim(), n = t.replace(/[\s\p{Cf}]/gu, "");
	if (n === "" || /^([a-z][a-z0-9+.-]*:|[/\\]{2}|\\)/i.test(n)) return ao(e) || void 0;
	try {
		return encodeURI(decodeURI(t));
	} catch {
		return encodeURI(t);
	}
}, co = ({ img: e, fill: t, variant: n, imageContainerHeight: r, thumbnail: i, children: a, onClick: o }) => /* @__PURE__ */ b("div", { children: /* @__PURE__ */ b("div", {
	className: `card__hero ${n}`,
	onClick: o,
	style: {
		backgroundColor: `${t}`,
		height: `${r}`
	},
	children: i ? /* @__PURE__ */ b(y, { children: a }) : /* @__PURE__ */ b("img", {
		src: so(e),
		role: "presentation",
		alt: ""
	})
}) });
co.propTypes = oo;
// components/Button.jsx
var lo = {
	buttonSize: e.oneOf([
		"large",
		"medium",
		"small",
		"lg",
		"md",
		"sm"
	]).isRequired,
	backgroundColor: e.oneOf(["light", "dark"]).isRequired,
	buttonType: e.oneOf([
		"primary",
		"primaryIcon",
		"secondary",
		"secondaryIcon",
		"tertiary",
		"tertiaryIcon",
		"text",
		"stacked",
		"icon",
		"inline",
		"intext"
	]).isRequired,
	copy: e.string.isRequired,
	image: e.element,
	textAlignment: e.oneOf(["left", "center"]),
	imageAlignment: e.oneOf(["left", "right"]),
	additionalClassnames: e.string,
	onClick: e.func,
	onKeyUp: e.func,
	buttonTitle: e.string.isRequired,
	disabled: e.bool,
	maxWidth: e.string,
	to: e.string
}, $ = (e) => {
	let t = "";
	return e.buttonSize === "large" || e.buttonSize === "lg" ? t += " button__lg " : e.buttonSize === "medium" || e.buttonSize === "md" ? t += " button__md " : (e.buttonSize === "small" || e.buttonSize === "sm") && (t += " button__sm "), e.buttonType === "primary" ? t += " button-type__primary-light " : e.buttonType === "secondary" ? e.backgroundColor === "light" ? t += " button-type__secondary-light " : e.backgroundColor === "dark" && (t += " button-type__secondary-dark ") : e.buttonType === "primaryIcon" ? e.backgroundColor === "light" && e.imageAlignment === "left" && (t += " button-type__primary-left-icon-light ") : e.buttonType === "secondaryIcon" ? e.backgroundColor === "light" ? e.imageAlignment === "left" && (t += " button-type__secondary-left-icon-light ") : e.backgroundColor === "dark" && e.imageAlignment === "left" && (t += " button-type__secondary-left-icon-dark ") : e.buttonType === "tertiary" ? t += " button-type__tertiary-light " : e.buttonType === "tertiaryIcon" ? e.imageAlignment === "left" && e.backgroundColor === "light" && (t += " button-type__tertiary-left-icon-light ") : e.buttonType === "text" ? e.backgroundColor === "light" ? e.imageAlignment === "left" ? t += " button-type__text-left-icon-light " : e.imageAlignment === "right" ? t += " button-type__text-right-icon-light " : t += " button-type__text-light " : e.backgroundColor === "dark" && (e.imageAlignment === "left" ? t += " button-type__text-left-icon-dark " : e.imageAlignment === "right" ? t += " button-type__text-right-icon-dark " : t += " button-type__text-dark ") : e.buttonType === "stacked" ? e.backgroundColor === "light" ? t += " button-type__stacked-icon-light " : e.backgroundColor === "dark" && (t += " button-type__stacked-icon-dark ") : e.buttonType === "icon" ? e.backgroundColor === "light" ? t += " button-type__icon-light " : e.backgroundColor === "dark" && (t += " button-type__icon-dark ") : e.buttonType === "inline" ? e.imageAlignment === "right" && (t += " button-type__inline-right-icon-light ") : e.buttonType === "intext" && (t += " button-type__intext-light "), e.textAlignment === "left" ? t += " button-text__left-align " : e.textAlignment === "center" && (t += " button-text__center-align "), e.additionalClassnames && (t += " ", t += e.additionalClassnames), t.includes("button-type__intext-light") ? /* @__PURE__ */ b("a", {
		"aria-label": e.buttonTitle,
		className: t,
		tabIndex: "0",
		onKeyUp: e.onKeyUp,
		onClick: e.onClick,
		disabled: e.disabled,
		style: { maxWidth: e.maxWidth },
		target: "_blank",
		rel: "noopener noreferrer",
		href: ao(e.to),
		children: e.copy
	}) : t.includes("left-icon") ? /* @__PURE__ */ x("button", {
		type: "button",
		"aria-label": e.buttonTitle,
		className: t,
		tabIndex: "0",
		onClick: e.onClick,
		disabled: e.disabled,
		style: { maxWidth: e.maxWidth },
		children: [e.image, e.copy]
	}) : t.includes("right-icon") ? /* @__PURE__ */ x("button", {
		type: "button",
		"aria-label": e.buttonTitle,
		className: t,
		tabIndex: "0",
		onClick: e.onClick,
		disabled: e.disabled,
		style: { maxWidth: e.maxWidth },
		children: [e.copy, e.image]
	}) : t.includes("stacked-icon") ? /* @__PURE__ */ x("button", {
		type: "button",
		"aria-label": e.buttonTitle,
		className: t,
		tabIndex: "0",
		onClick: e.onClick,
		disabled: e.disabled,
		style: { maxWidth: e.maxWidth },
		children: [/* @__PURE__ */ b("div", {
			className: "stacked-button__only-image",
			children: e.image
		}), /* @__PURE__ */ b("div", {
			className: "stacked-button__only-text",
			children: e.copy
		})]
	}) : t.includes("icon-light") || t.includes("icon-dark") ? /* @__PURE__ */ b("button", {
		type: "button",
		"aria-label": e.buttonTitle,
		className: t,
		tabIndex: "0",
		onClick: e.onClick,
		disabled: e.disabled,
		style: { maxWidth: e.maxWidth },
		children: e.image
	}) : /* @__PURE__ */ b("button", {
		type: "button",
		"aria-label": e.buttonTitle,
		className: t,
		tabIndex: "0",
		onClick: e.onClick,
		disabled: e.disabled,
		style: { maxWidth: e.maxWidth },
		children: e.copy
	});
};
$.propTypes = lo;
// helpers/nodeTextHelper.js
var uo = (e) => typeof e == "string" || typeof e == "number" ? String(e) : Array.isArray(e) ? e.map(uo).join(" ") : s.isValidElement(e) ? uo(e.props?.children) : "", 
// components/cards/CardButton.jsx
es = {
	link: e.string,
	govLink: e.bool,
	onlyPerformAction: e.bool,
	action: e.func,
	text: e.oneOfType([e.string, e.object]),
	variant: e.string,
	customClassName: e.string,
	children: e.oneOfType([e.string, e.object]),
	disabled: e.bool
}, ts = ({ link: e, govLink: t, onlyPerformAction: n = !1, action: r, text: i, variant: a = "secondary", customClassName: o = "", children: s, backgroundColor: c, buttonSize: l, textAlignment: u, disabled: d = !1 }) => {
	let f = ((e) => uo(e).replace(/\s+/g, " ").trim())(i || s), p = {
		primary: "primary",
		secondary: "secondary",
		text: "text"
	}, m = {
		primary: "card__button--primary",
		secondary: "card__button--secondary ",
		text: "card__button--borderless"
	}, h = (e) => {
		if (typeof e != "string" || !/^\/(?![/\\])/.test(e)) return null;
		try {
			let t = new URL(e, window.location.origin);
			return t.origin === window.location.origin ? `${t.pathname}${t.search}${t.hash}` : null;
		} catch {
			return null;
		}
	}, g = () => {
		let t = e ? h(e) || ao(e) : null;
		t && (window.location.href = t), r && r();
	}, _ = (e) => {
		e.key === "Enter" && g();
	}, v = (e) => {
		e.key === "Enter" && r && r();
	}, y = () => {
		g();
	};
	return n === !0 ? /* @__PURE__ */ b("div", {
		className: "card__button",
		children: /* @__PURE__ */ b($, {
			additionalClassnames: o,
			onKeyUp: (e) => v(e),
			onClick: r,
			copy: i || s,
			buttonTitle: f,
			buttonSize: "md",
			buttonType: p[a] === void 0 ? "secondary" : p[a],
			backgroundColor: "light",
			textAlignment: "center",
			disabled: d
		})
	}) : /* @__PURE__ */ b("div", {
		className: "card__button",
		children: t ? /* @__PURE__ */ b("div", {
			className: `card__button--secondary ${m[a]}`,
			children: /* @__PURE__ */ b($, {
				tabIndex: "0",
				additionalClassnames: o,
				onClick: y,
				onKeyUp: (e) => _(e),
				copy: i || s,
				buttonTitle: f,
				buttonSize: l,
				textAlignment: u,
				buttonType: p[a] === void 0 ? "secondary" : p[a],
				backgroundColor: c,
				disabled: d
			})
		}) : /* @__PURE__ */ b("div", {
			className: `${m[a]}`,
			children: /* @__PURE__ */ b($, {
				tabIndex: "0",
				additionalClassnames: o,
				onClick: y,
				onKeyUp: (e) => _(e),
				copy: i || s,
				buttonTitle: f,
				buttonSize: l,
				textAlignment: u,
				buttonType: p[a] === void 0 ? "secondary" : p[a],
				backgroundColor: c,
				disabled: d
			})
		})
	});
};
ts.propTypes = es;
// components/NewPicker.jsx
var ns = {
	size: e.oneOf([
		"sm",
		"md",
		"lg",
		"small",
		"medium",
		"large"
	]),
	label: e.string,
	leftIcon: e.oneOfType([
		e.string,
		e.element,
		e.object
	]),
	sortFn: e.func,
	selectedOption: e.oneOfType([e.node, e.string]),
	classname: e.string,
	dropdownClassname: e.string,
	buttonClassname: e.string,
	minTextWidth: e.string,
	id: e.string,
	options: e.arrayOf(e.shape({
		name: e.oneOfType([
			e.string,
			e.node,
			e.number
		]),
		value: e.any,
		onClick: e.func,
		classNames: e.string
	})),
	children: e.node,
	enabled: e.bool,
	parentWidth: e.number,
	infoSection: e.bool,
	infoSectionContent: e.string
}, rs = (e, t, n) => e.name === n ? -1 : t.name === n ? 1 : e.name < t.name ? -1 : +(e.name > t.name), is = ({ size: e, label: t = "", children: n, leftIcon: r, enabled: s, id: c = "", options: l, selectedOption: u, dropdownClassname: d = "", buttonClassname: f = "", minTextWidth: p = "", classname: m = "", sortFn: h = rs, parentWidth: g, infoSection: y = !1, infoSectionContent: S = "" }) => {
	let C = a(null), w = a(null), [T, E] = o(!1), [D, O] = o(s || !1), k = "usa-dt-picker__button-icon--svg", A = y ? "310px" : "initial", j = (e) => {
		e.preventDefault(), E(!T);
	}, M = (e) => {
		e.key === "Escape" && T && E(!T);
	}, N = (e, t) => h(e, t, u), P = "";
	return e === "sm" || e === "small" ? P = "-sm" : e === "md" || e === "medium" ? P = "-md" : (e === "lg" || e === "large") && (P = "-lg"), i(() => {
		let e = (e) => {
			T && C.current && !C.current.contains(e.target) && e.target.id !== `${c}-${k}` && e.target.parentNode.id !== `${c}-${k}` && E(!1);
		};
		return document.addEventListener("click", e), () => {
			document.removeEventListener("click", e);
		};
	}, [T, c]), i(() => {
		O(s);
	}, [s]), /* @__PURE__ */ x("div", {
		className: `filter__dropdown-container ${m}`,
		ref: C,
		children: [t !== "" && /* @__PURE__ */ b("span", {
			className: `filter__dropdown-label${P}`,
			children: t
		}), /* @__PURE__ */ x("div", {
			className: "filter__dropdown-button-list-container",
			children: [/* @__PURE__ */ x("button", {
				className: `filter__dropdown-button${P} ${D ? "enabled" : "not-enabled"} ${f}`,
				ref: w,
				"aria-label": "Filter Dropdown Button",
				onClick: j,
				onKeyUp: M,
				style: { maxWidth: `${g}px` },
				type: "button",
				children: [
					r && /* @__PURE__ */ b("span", {
						className: "filter__dropdown-left-icon",
						children: /* @__PURE__ */ b(v, {
							icon: r,
							alt: "page title bar button icon"
						})
					}),
					n || /* @__PURE__ */ b("span", {
						className: `filter__dropdown-button-text ${p}`,
						children: u
					}),
					/* @__PURE__ */ x("span", {
						className: "filter__dropdown-chevron",
						children: [!T && /* @__PURE__ */ b(v, {
							icon: "chevron-down",
							alt: "Toggle menu"
						}), T && /* @__PURE__ */ b(v, {
							icon: "chevron-up",
							alt: "Toggle menu"
						})]
					})
				]
			}), T && /* @__PURE__ */ b("div", {
				className: "filter__dropdown__list-info-wrapper",
				style: { maxWidth: `${g}px` },
				children: /* @__PURE__ */ x("ul", {
					className: `filter__dropdown-list${P} ${T ? "" : "hide"} ${D ? "enabled" : "not-enabled"} ${d}`,
					style: {
						maxWidth: `${g}px`,
						height: A
					},
					children: [l?.sort(N).map((e) => ({
						...e,
						onClick: ((e) => (t) => {
							e(t), E(!1);
						})(e.onClick)
					})).map((e) => /* @__PURE__ */ b("li", {
						className: `filter__dropdown-list-item ${e?.classNames ? e.classNames : ""} ${e.name?.trim() === u?.trim() ? "active" : ""}`,
						children: /* @__PURE__ */ b("button", {
							style: {
								display: "block",
								width: "100%"
							},
							tabIndex: 0,
							onClick: (t) => {
								t.preventDefault(), e.onClick(e.value);
							},
							onKeyUp: (t) => {
								t.preventDefault(), t.key === "Enter" && e.onClick(e.value);
							},
							className: "filter__dropdown-item",
							type: "button",
							children: e.component ? e.component : e.name
						})
					}, _())), y && /* @__PURE__ */ b("li", { children: /* @__PURE__ */ x("div", {
						className: "filter__dropdown-explainer",
						style: { width: `${g}px` },
						children: [/* @__PURE__ */ b("div", { className: "filter__dropdownSeparator" }), /* @__PURE__ */ b("div", {
							className: "filter__dropdown-content",
							children: S
						})]
					}) })]
				})
			})]
		})]
	});
};
is.propTypes = ns;
export { $ as Button, no as CardBody, ts as CardButton, eo as CardContainer, co as CardHero, ri as Carousel, or as ComingSoon, di as DownloadIconButton, q as ErrorMessage, ra as FiscalYearPicker, ua as FlexGridCol, ca as FlexGridContainer, la as FlexGridRow, K as GenericMessage, ur as InformationBoxes, J as LoadingMessage, is as NewPicker, lt as NoResultsMessage, li as PageHeader, ce as Pagination, W as Picker, it as QuarterPicker, ot as SearchBar, dr as SectionHeader, ti as SectionWrapper, oa as ShareIcon, cn as Table, ar as Tabs, er as TooltipComponent, X as TooltipWrapper, et as useCumulativeQuarterPicker, sa as useDynamicStickyClass };
