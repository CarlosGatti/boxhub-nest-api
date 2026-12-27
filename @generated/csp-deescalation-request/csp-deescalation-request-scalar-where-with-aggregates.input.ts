import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { EnumCspDeescalationStatusWithAggregatesFilter } from '../prisma/enum-csp-deescalation-status-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';
import { DateTimeNullableWithAggregatesFilter } from '../prisma/date-time-nullable-with-aggregates-filter.input';

@InputType()
export class CspDeescalationRequestScalarWhereWithAggregatesInput {

    @Field(() => [CspDeescalationRequestScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspDeescalationRequestScalarWhereWithAggregatesInput>;

    @Field(() => [CspDeescalationRequestScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspDeescalationRequestScalarWhereWithAggregatesInput>;

    @Field(() => [CspDeescalationRequestScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspDeescalationRequestScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    facilityId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    publicId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    inmateId?: StringWithAggregatesFilter;

    @Field(() => EnumCspDeescalationStatusWithAggregatesFilter, {nullable:true})
    status?: EnumCspDeescalationStatusWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    lockVersion?: IntWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    requestedAt?: DateTimeWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    requestedByUserId?: IntWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    assignedTeamLabel?: StringNullableWithAggregatesFilter;

    @Field(() => DateTimeNullableWithAggregatesFilter, {nullable:true})
    reviewedAt?: DateTimeNullableWithAggregatesFilter;

    @Field(() => DateTimeNullableWithAggregatesFilter, {nullable:true})
    completedAt?: DateTimeNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    administrativeNote?: StringNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    createdShiftCode?: StringNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    responsibleTeamLabel?: StringNullableWithAggregatesFilter;
}
