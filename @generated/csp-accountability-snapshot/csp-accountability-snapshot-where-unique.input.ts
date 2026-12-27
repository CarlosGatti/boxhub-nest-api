import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAccountabilitySnapshotWhereInput } from './csp-accountability-snapshot-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { EnumCspAccountabilitySnapshotSourceFilter } from '../prisma/enum-csp-accountability-snapshot-source-filter.input';
import { JsonNullableFilter } from '../prisma/json-nullable-filter.input';
import { CspOperationsFacilityRelationFilter } from '../csp-operations-facility/csp-operations-facility-relation-filter.input';

@InputType()
export class CspAccountabilitySnapshotWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => [CspAccountabilitySnapshotWhereInput], {nullable:true})
    AND?: Array<CspAccountabilitySnapshotWhereInput>;

    @Field(() => [CspAccountabilitySnapshotWhereInput], {nullable:true})
    OR?: Array<CspAccountabilitySnapshotWhereInput>;

    @Field(() => [CspAccountabilitySnapshotWhereInput], {nullable:true})
    NOT?: Array<CspAccountabilitySnapshotWhereInput>;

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

    @Field(() => CspOperationsFacilityRelationFilter, {nullable:true})
    facility?: CspOperationsFacilityRelationFilter;
}
