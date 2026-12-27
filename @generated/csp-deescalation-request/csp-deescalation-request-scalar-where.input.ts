import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumCspDeescalationStatusFilter } from '../prisma/enum-csp-deescalation-status-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';

@InputType()
export class CspDeescalationRequestScalarWhereInput {

    @Field(() => [CspDeescalationRequestScalarWhereInput], {nullable:true})
    AND?: Array<CspDeescalationRequestScalarWhereInput>;

    @Field(() => [CspDeescalationRequestScalarWhereInput], {nullable:true})
    OR?: Array<CspDeescalationRequestScalarWhereInput>;

    @Field(() => [CspDeescalationRequestScalarWhereInput], {nullable:true})
    NOT?: Array<CspDeescalationRequestScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    facilityId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    publicId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    inmateId?: StringFilter;

    @Field(() => EnumCspDeescalationStatusFilter, {nullable:true})
    status?: EnumCspDeescalationStatusFilter;

    @Field(() => IntFilter, {nullable:true})
    lockVersion?: IntFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    requestedAt?: DateTimeFilter;

    @Field(() => IntFilter, {nullable:true})
    requestedByUserId?: IntFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    assignedTeamLabel?: StringNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    reviewedAt?: DateTimeNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    completedAt?: DateTimeNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    administrativeNote?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    createdShiftCode?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    responsibleTeamLabel?: StringNullableFilter;
}
