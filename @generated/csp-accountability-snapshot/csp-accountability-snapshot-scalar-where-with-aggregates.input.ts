import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { EnumCspAccountabilitySnapshotSourceWithAggregatesFilter } from '../prisma/enum-csp-accountability-snapshot-source-with-aggregates-filter.input';
import { JsonNullableWithAggregatesFilter } from '../prisma/json-nullable-with-aggregates-filter.input';

@InputType()
export class CspAccountabilitySnapshotScalarWhereWithAggregatesInput {

    @Field(() => [CspAccountabilitySnapshotScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspAccountabilitySnapshotScalarWhereWithAggregatesInput>;

    @Field(() => [CspAccountabilitySnapshotScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspAccountabilitySnapshotScalarWhereWithAggregatesInput>;

    @Field(() => [CspAccountabilitySnapshotScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspAccountabilitySnapshotScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    facilityId?: StringWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    capturedAt?: DateTimeWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    onGround?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    offGround?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    headcount?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    unverifiedCount?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    reconciliationRequired?: IntWithAggregatesFilter;

    @Field(() => EnumCspAccountabilitySnapshotSourceWithAggregatesFilter, {nullable:true})
    source?: EnumCspAccountabilitySnapshotSourceWithAggregatesFilter;

    @Field(() => JsonNullableWithAggregatesFilter, {nullable:true})
    metadata?: JsonNullableWithAggregatesFilter;
}
