import type { Address } from '@solana/addresses';

import type {
    GetTransactionApiResponseBase58,
    GetTransactionApiResponseBase64,
    GetTransactionApiResponseJson,
    GetTransactionApiResponseJsonParsed,
} from '../getTransaction';
import type { GetTransactionsForAddressApi } from '../getTransactionsForAddress';
import type { TransactionMetaBase } from '../transaction-meta';

type TokenBalances = Pick<TransactionMetaBase, 'postTokenBalances' | 'preTokenBalances'>;
type TransactionResponse =
    | GetTransactionApiResponseBase58<0>
    | GetTransactionApiResponseBase64<0>
    | GetTransactionApiResponseJson<0>
    | GetTransactionApiResponseJsonParsed<0>;

declare const transaction: TransactionResponse;
declare const rpc: GetTransactionsForAddressApi;
declare const address: Address;

// [DESCRIBE] Transaction metadata token balances
{
    // The wire field can be omitted, explicitly null, or an empty array.
    {
        ({}) satisfies TokenBalances;
        ({ postTokenBalances: null, preTokenBalances: null }) satisfies TokenBalances;
        ({ postTokenBalances: [], preTokenBalances: [] }) satisfies TokenBalances;
    }

    // An undefined-only check on getTransaction leaves null in the type.
    {
        if (transaction.meta && transaction.meta.preTokenBalances !== undefined) {
            // @ts-expect-error Nullable balances still need a null check.
            transaction.meta.preTokenBalances.map(balance => balance.accountIndex);
        }
    }

    // Full address history preserves the same nullable metadata type.
    {
        const { data } = rpc.getTransactionsForAddress(address, {
            encoding: 'jsonParsed',
            maxSupportedTransactionVersion: 0,
            transactionDetails: 'full',
        });
        for (const { meta } of data) {
            if (meta && meta.postTokenBalances !== undefined) {
                // @ts-expect-error Nullable balances still need a null check.
                meta.postTokenBalances.map(balance => balance.accountIndex);
            }
            meta?.postTokenBalances?.map(balance => balance.accountIndex);
        }
    }
}
