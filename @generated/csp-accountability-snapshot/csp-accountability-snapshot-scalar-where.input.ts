import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { EnumCspAccountabilitySnapshotSourceFilter } from '../prisma/enum-csp-accountability-snapshot-source-filter.input';
import { JsonNullableFilter } from '../prisma/json-nullable-filter.input';

@InputType()
export class CspAccountabilitySnapshotScalarWhereInput {

    @Field(() => [CspAccountabilitySnapshotScalarWhereInput], {nullable:true})
    AND?: Array<CspAccountabilitySnapshotScalarWhereInput>;

    @Field(() => [CspAccountabilitySnapshotScalarWhereInput], {nullable:true})
    OR?: Array<CspAccountabilitySnapshotScalarWhereInput>;

    @Field(() => [CspAccountabilitySnapshotScalarWhereInput], {nullable:true})
    NOT?: Array<CspAccountabilitySnapshotScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    facilityId?: StringFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    capturedAt?: DateTimeFilter;

    @Field(() => IntFilter, {nullable:true})
    onGround?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    offGround?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    headcount?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    unverifiedCount?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    reconciliationRequired?: IntFilter;

    @Field(() => EnumCspAccountabilitySnapshotSourceFilter, {nullable:true})
    source?: EnumCspAccountabilitySnapshotSourceFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    metadata?: JsonNullableFilter;
}
