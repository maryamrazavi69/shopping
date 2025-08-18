// تعریف breakpointها
const breakpoints = {
  ss: window.matchMedia('(min-width: 0px)'),
  xs: window.matchMedia('(min-width: 480px)'),
  md: window.matchMedia('(min-width: 768px)'),
  lg: window.matchMedia('(min-width: 1024px)'),
};

// تابع بررسی
function checkBreakpoints() {
    let rowsCount = 2;

    
  if (breakpoints.lg.matches) {
    rowsCount = 4
  } else if (breakpoints.md.matches) {
    rowsCount = 3
  } else if (breakpoints.xs.matches) {
    rowsCount = 4
  }else if (breakpoints.ss.matches) {
    rowsCount = 2
  }
  
  return rowsCount;
}

export {checkBreakpoints}

