import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumCspPorterAssignmentStatusFilter } from '../prisma/enum-csp-porter-assignment-status-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';

@InputType()
export class CspPorterAssignmentScalarWhereInput {

    @Field(() => [CspPorterAssignmentScalarWhereInput], {nullable:true})
    AND?: Array<CspPorterAssignmentScalarWhereInput>;

    @Field(() => [CspPorterAssignmentScalarWhereInput], {nullable:true})
    OR?: Array<CspPorterAssignmentScalarWhereInput>;

    @Field(() => [CspPorterAssignmentScalarWhereInput], {nullable:true})
    NOT?: Array<CspPorterAssignmentScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    facilityId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    positionId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    inmateId?: StringFilter;

    @Field(() => EnumCspPorterAssignmentStatusFilter, {nullable:true})
    status?: EnumCspPorterAssignmentStatusFilter;

    @Field(() => IntFilter, {nullable:true})
    lockVersion?: IntFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    voluntaryParticipationConfirmedAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    assignedAt?: DateTimeFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    endedAt?: DateTimeNullableFilter;

    @Field(() => IntFilter, {nullable:true})
    assignedByUserId?: IntFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    endedByUserId?: IntNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    endReason?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    administrativeNote?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    replacesAssignmentId?: StringNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;
}
