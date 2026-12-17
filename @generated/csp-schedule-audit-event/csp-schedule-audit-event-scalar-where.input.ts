import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { JsonNullableFilter } from '../prisma/json-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';

@InputType()
export class CspScheduleAuditEventScalarWhereInput {

    @Field(() => [CspScheduleAuditEventScalarWhereInput], {nullable:true})
    AND?: Array<CspScheduleAuditEventScalarWhereInput>;

    @Field(() => [CspScheduleAuditEventScalarWhereInput], {nullable:true})
    OR?: Array<CspScheduleAuditEventScalarWhereInput>;

    @Field(() => [CspScheduleAuditEventScalarWhereInput], {nullable:true})
    NOT?: Array<CspScheduleAuditEventScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    unitId?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    revisionId?: StringNullableFilter;

    @Field(() => IntFilter, {nullable:true})
    actorUserId?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    action?: StringFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    payload?: JsonNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;
}
