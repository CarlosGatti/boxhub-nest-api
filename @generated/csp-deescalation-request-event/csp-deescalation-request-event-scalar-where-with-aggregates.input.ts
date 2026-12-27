import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { EnumCspDeescalationStatusNullableWithAggregatesFilter } from '../prisma/enum-csp-deescalation-status-nullable-with-aggregates-filter.input';
import { EnumCspDeescalationStatusWithAggregatesFilter } from '../prisma/enum-csp-deescalation-status-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';

@InputType()
export class CspDeescalationRequestEventScalarWhereWithAggregatesInput {

    @Field(() => [CspDeescalationRequestEventScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspDeescalationRequestEventScalarWhereWithAggregatesInput>;

    @Field(() => [CspDeescalationRequestEventScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspDeescalationRequestEventScalarWhereWithAggregatesInput>;

    @Field(() => [CspDeescalationRequestEventScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspDeescalationRequestEventScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    requestId?: StringWithAggregatesFilter;

    @Field(() => EnumCspDeescalationStatusNullableWithAggregatesFilter, {nullable:true})
    fromStatus?: EnumCspDeescalationStatusNullableWithAggregatesFilter;

    @Field(() => EnumCspDeescalationStatusWithAggregatesFilter, {nullable:true})
    toStatus?: EnumCspDeescalationStatusWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    actorUserId?: IntWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    occurredAt?: DateTimeWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    note?: StringNullableWithAggregatesFilter;
}
