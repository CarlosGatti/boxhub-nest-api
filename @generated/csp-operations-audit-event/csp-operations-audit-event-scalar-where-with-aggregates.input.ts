import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { JsonNullableWithAggregatesFilter } from '../prisma/json-nullable-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';

@InputType()
export class CspOperationsAuditEventScalarWhereWithAggregatesInput {

    @Field(() => [CspOperationsAuditEventScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspOperationsAuditEventScalarWhereWithAggregatesInput>;

    @Field(() => [CspOperationsAuditEventScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspOperationsAuditEventScalarWhereWithAggregatesInput>;

    @Field(() => [CspOperationsAuditEventScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspOperationsAuditEventScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    facilityId?: StringWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    actorUserId?: IntWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    action?: StringWithAggregatesFilter;

    @Field(() => JsonNullableWithAggregatesFilter, {nullable:true})
    payload?: JsonNullableWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;
}
