import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant", // Evita que se vea un deslizamiento lento al cambiar de vista
    });
  }, [pathname]);

  return null;
}

export default ScrollToTop;