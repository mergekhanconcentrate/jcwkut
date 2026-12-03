// free signals: https://194-242-56-10.sslip.io/m/gh
/** Share one account read within one submission check. Create again at every boundary, including beforeSend. */
export function submissionAccountRead<T>(read:()=>Promise<T>):()=>Promise<T> {
  let snapshot:Promise<T>|undefined;
  return ()=>snapshot??=read();
}
