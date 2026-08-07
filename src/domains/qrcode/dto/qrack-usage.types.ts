import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class QrackResourceUsageType {
  @Field(() => Int)
  used: number;

  /** `null` means unlimited (Pro). */
  @Field(() => Int, { nullable: true })
  limit?: number | null;
}

@ObjectType()
export class QrackUsageSummaryType {
  @Field()
  appCode: string;

  @Field()
  isEntitled: boolean;

  @Field(() => QrackResourceUsageType)
  storages: QrackResourceUsageType;

  @Field(() => QrackResourceUsageType)
  containers: QrackResourceUsageType;

  @Field(() => QrackResourceUsageType)
  items: QrackResourceUsageType;

  /** Per-storage member cap on free tier; `null` when Pro (unlimited). */
  @Field(() => Int, { nullable: true })
  membersPerStorageLimit?: number | null;
}
