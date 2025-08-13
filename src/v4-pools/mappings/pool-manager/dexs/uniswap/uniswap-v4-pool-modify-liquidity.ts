import { Pool as PoolEntity, Token as TokenEntity } from "../../../../../../generated/schema";
import { ModifyLiquidity as ModifyLiquidityEvent } from "../../../../../../generated/UniswapV4PoolManager/UniswapV4PoolManager";
import { handleV4PoolModifyLiquidity } from "../../v4-pool-modify-liquidity";

export function handleUniswapV4ModifyLiquidity(event: ModifyLiquidityEvent): void {
  const poolEntity = PoolEntity.load(event.params.id)!;
  const token0 = TokenEntity.load(poolEntity.token0)!;
  const token1 = TokenEntity.load(poolEntity.token1)!;

  handleV4PoolModifyLiquidity(
    poolEntity,
    token0,
    token1,
    event.params.liquidityDelta,
    event.params.tickLower,
    event.params.tickUpper,
  );
}
