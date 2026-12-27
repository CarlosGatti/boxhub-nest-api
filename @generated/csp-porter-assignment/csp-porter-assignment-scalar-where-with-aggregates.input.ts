import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { EnumCspPorterAssignmentStatusWithAggregatesFilter } from '../prisma/enum-csp-porter-assignment-status-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';
import { DateTimeNullableWithAggregatesFilter } from '../prisma/date-time-nullable-with-aggregates-filter.input';
import { IntNullableWithAggregatesFilter } from '../prisma/int-nullable-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';

@InputType()
export class CspPorterAssignmentScalarWhereWithAggregatesInput {

    @Field(() => [CspPorterAssignmentScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspPorterAssignmentScalarWhereWithAggregatesInput>;

    @Field(() => [CspPorterAssignmentScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspPorterAssignmentScalarWhereWithAggregatesInput>;

    @Field(() => [CspPorterAssignmentScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspPorterAssignmentScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    facilityId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    positionId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    inmateId?: StringWithAggregatesFilter;

    @Field(() => EnumCspPorterAssignmentStatusWithAggregatesFilter, {nullable:true})
    status?: EnumCspPorterAssignmentStatusWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    lockVersion?: IntWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    voluntaryParticipationConfirmedAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    assignedAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeNullableWithAggregatesFilter, {nullable:true})
    endedAt?: DateTimeNullableWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    assignedByUserId?: IntWithAggregatesFilter;

    @Field(() => IntNullableWithAggregatesFilter, {nullable:true})
    endedByUserId?: IntNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    endReason?: StringNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    administrativeNote?: StringNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    replacesAssignmentId?: StringNullableWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;
}
