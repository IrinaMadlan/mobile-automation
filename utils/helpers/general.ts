export const allowAutomationParam =
  '?GreatOaksFromLittleAcornsGrow=' + process.env.PERIMETERX_AUTH_MADLAN;
export const abTestsDisable = '&operator=automation';
export const popupDisable = '&popups=disable';
export const disableSSRParam = '&devDisableSSR=1';
export const disableGoogleLoginParam = '&googleLogin=disable';

// export const addCredsToBaseUrl = () => {
//   return `https://${process.env.MADLAN_AUTH_USER}:${process.env.MADLAN_AUTH_PASSWORD}@${process.env.BASE_URL!.slice(8)}`;
// };

export const createUrl = (
  path: string,
  disableSSR: boolean = false,
  disableGoogleLogin: boolean = true,
) => {
  const url: string =
    process.env.BASE_URL +
    //addCredsToBaseUrl() +
    addAutomationParam(encodeHebrewWords(path)) +
    abTestsDisable +
    popupDisable +
    (disableSSR ? disableSSRParam : '') +
    (disableGoogleLogin ? disableGoogleLoginParam : '');
  return url;
};

export const encodeHebrewWords = (str: string) => {
  const encodedString = str.replace(/[\u0590-\u05FF]+/g, (match) =>
    encodeURIComponent(match)
  );
  return encodedString;
};

export const addAutomationParam = (url: string) => {
  return url.indexOf('?') == -1
    ? url +
        '?GreatOaksFromLittleAcornsGrow=' +
        process.env.PERIMETERX_AUTH_MADLAN
    : url +
        '&GreatOaksFromLittleAcornsGrow=' +
        process.env.PERIMETERX_AUTH_MADLAN;
};
