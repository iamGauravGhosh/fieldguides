# Foreign.C.Error

Translate C errno-style failure conventions into Haskell IO errors.

**Scope:** Haskell 2010. **Package:** `base`.

Use errno only when the C API documents that it sets it on failure. A successful call may leave an old errno value unchanged.

## Import and explore

```haskell
import Foreign.C.Error
```

This is an import fragment. In GHCi use `:browse Foreign.C.Error` to see your installed version. Examples below assume this import and Prelude. Foreign-memory examples also use `Foreign` (for Ptr, allocation, peek/poke, arrays, and nullPtr), `Foreign.C.String` for string helpers, and `Data.Int`/`Data.Word` for fixed-width types. Add those focused imports when copying a fragment; qualify names if imports conflict.

## Errno, getErrno, resetErrno, errnoToIOError {#entry-1}

```haskell
getErrno :: IO Errno; errnoToIOError :: String -> Errno -> Maybe Handle -> Maybe String -> IOError
```

Inspect errno or attach it to a Haskell error with operation/path context.

For example, `resetErrno >> getErrno` gives `returns the reset errno value`.

Inspect promptly after the failing call; unrelated calls can change it.

## eOK, eACCES, eEXIST, eINTR, eINVAL, eNOENT, eNOSYS, ePERM, ePIPE, eWOULDBLOCK {#entry-2}

```haskell
eNOENT :: Errno
```

Named error constants describe file absence, permissions, interrupted calls, and other C error conditions.

For example, `errnoToIOError "open" eNOENT Nothing (Just "missing.txt")` gives `an IOError describing absent input`.

The full platform errno constant inventory is in the primary reference. Not every named error is supported by every OS.

## throwErrno, throwErrnoIf, throwErrnoIf_, throwErrnoIfRetry, throwErrnoIfRetry_, throwErrnoIfMinus1, throwErrnoIfMinus1_, throwErrnoIfMinus1Retry, throwErrnoIfMinus1Retry_, throwErrnoIfNull, throwErrnoIfNullRetry, throwErrnoPath, throwErrnoPathIf, throwErrnoPathIf_, throwErrnoPathIfNull, throwErrnoPathIfMinus1 {#entry-3}

```haskell
throwErrnoIfMinus1 :: (Eq a, Num a) => String -> IO a -> IO a
```

Run a C-style action and throw only if its documented sentinel indicates failure. Variants accept predicates, discard results, retry EINTR, or attach a path.

For example, `throwErrnoIfMinus1 "operation" (pure (7 :: Int))` gives `returns 7`.

Do not retry blindly if an operation can have partial effects; obey the C API's interruption contract.

## Validity and blocking retry {#errno-details}

`isValidErrno :: Errno -> Bool` checks whether a named errno value is valid on the platform. Error constants correspond to C errno macro names: for instance eACCES denotes access denial, eEXIST an existing entry, eINTR interruption, eNOMEM insufficient memory, and ePIPE a broken pipe. Error names do not imply the OS supports them; test validity before depending on a platform-specific constant.

The `throwErrnoIfRetryMayBlock` family accepts an additional IO action to run when EAGAIN/EWOULDBLOCK would make an immediate retry unhelpful. Variants specialize to -1 or null sentinels or discard results. For example, an event-loop integration can wait for readiness before retrying the documented C operation. Do not replace readiness with an arbitrary sleep; retries must preserve partial-effect semantics. `throwErrnoPathIfMinus1_` discards a successful result and adds a path to failures.

## Usage and best practices

An errno value is meaningful only alongside the function result and its documented convention. Consult the complete constants/variant inventory in the linked primary module reference.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`Errno` · `e2BIG` · `eACCES` · `eADDRINUSE` · `eADDRNOTAVAIL` · `eADV` · `eAFNOSUPPORT` · `eAGAIN` · `eALREADY` · `eBADF` · `eBADMSG` · `eBADRPC` · `eBUSY` · `eCHILD` · `eCOMM` · `eCONNABORTED` · `eCONNREFUSED` · `eCONNRESET` · `eDEADLK` · `eDESTADDRREQ` · `eDIRTY` · `eDOM` · `eDQUOT` · `eEXIST` · `eFAULT` · `eFBIG` · `eFTYPE` · `eHOSTDOWN` · `eHOSTUNREACH` · `eIDRM` · `eILSEQ` · `eINPROGRESS` · `eINTR` · `eINVAL` · `eIO` · `eISCONN` · `eISDIR` · `eLOOP` · `eMFILE` · `eMLINK` · `eMSGSIZE` · `eMULTIHOP` · `eNAMETOOLONG` · `eNETDOWN` · `eNETRESET` · `eNETUNREACH` · `eNFILE` · `eNOBUFS` · `eNODATA` · `eNODEV` · `eNOENT` · `eNOEXEC` · `eNOLCK` · `eNOLINK` · `eNOMEM` · `eNOMSG` · `eNONET` · `eNOPROTOOPT` · `eNOSPC` · `eNOSR` · `eNOSTR` · `eNOSYS` · `eNOTBLK` · `eNOTCONN` · `eNOTDIR` · `eNOTEMPTY` · `eNOTSOCK` · `eNOTTY` · `eNXIO` · `eOK` · `eOPNOTSUPP` · `ePERM` · `ePFNOSUPPORT` · `ePIPE` · `ePROCLIM` · `ePROCUNAVAIL` · `ePROGMISMATCH` · `ePROGUNAVAIL` · `ePROTO` · `ePROTONOSUPPORT` · `ePROTOTYPE` · `eRANGE` · `eREMCHG` · `eREMOTE` · `eROFS` · `eRPCMISMATCH` · `eRREMOTE` · `eSHUTDOWN` · `eSOCKTNOSUPPORT` · `eSPIPE` · `eSRCH` · `eSRMNT` · `eSTALE` · `eTIME` · `eTIMEDOUT` · `eTOOMANYREFS` · `eTXTBSY` · `eUSERS` · `eWOULDBLOCK` · `eXDEV` · `errnoToIOError` · `getErrno` · `isValidErrno` · `resetErrno` · `throwErrno` · `throwErrnoIf` · `throwErrnoIfMinus1` · `throwErrnoIfMinus1Retry` · `throwErrnoIfMinus1RetryMayBlock` · `throwErrnoIfMinus1RetryMayBlock_` · `throwErrnoIfMinus1Retry_` · `throwErrnoIfMinus1_` · `throwErrnoIfNull` · `throwErrnoIfNullRetry` · `throwErrnoIfNullRetryMayBlock` · `throwErrnoIfRetry` · `throwErrnoIfRetryMayBlock` · `throwErrnoIfRetryMayBlock_` · `throwErrnoIfRetry_` · `throwErrnoIf_` · `throwErrnoPath` · `throwErrnoPathIf` · `throwErrnoPathIfMinus1` · `throwErrnoPathIfMinus1_` · `throwErrnoPathIfNull` · `throwErrnoPathIf_`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch26.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
