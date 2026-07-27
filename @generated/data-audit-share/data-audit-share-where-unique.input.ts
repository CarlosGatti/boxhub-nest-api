import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DataAuditShareWhereInput } from './data-audit-share-where.input';
import { IntFilter } from '../prisma/int-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { JsonFilter } from '../prisma/json-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DataAuditRunRelationFilter } from '../data-audit-run/data-audit-run-relation-filter.input';

@InputType()
export class DataAuditShareWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => String, {nullable:true})
    token?: string;

    @Field(() => [DataAuditShareWhereInput], {nullable:true})
    AND?: Array<DataAuditShareWhereInput>;

    @Field(() => [DataAuditShareWhereInput], {nullable:true})
    OR?: Array<DataAuditShareWhereInput>;

    @Field(() => [DataAuditShareWhereInput], {nullable:true})
    NOT?: Array<DataAuditShareWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    auditRunId?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    title?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    recipientName?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    personalMessage?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    inviteCtaLabel?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    invitePath?: StringNullableFilter;

    @Field(() => JsonFilter, {nullable:true})
    reportPayload?: JsonFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    createdByUserId?: IntNullableFilter;

    @Field(() => IntFilter, {nullable:true})
    viewCount?: IntFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    lastViewedAt?: DateTimeNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    expiresAt?: DateTimeNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    revokedAt?: DateTimeNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => DataAuditRunRelationFilter, {nullable:true})
    auditRun?: DataAuditRunRelationFilter;
}
