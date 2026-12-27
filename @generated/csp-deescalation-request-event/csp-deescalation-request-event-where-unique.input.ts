import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestEventWhereInput } from './csp-deescalation-request-event-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumCspDeescalationStatusNullableFilter } from '../prisma/enum-csp-deescalation-status-nullable-filter.input';
import { EnumCspDeescalationStatusFilter } from '../prisma/enum-csp-deescalation-status-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { CspDeescalationRequestRelationFilter } from '../csp-deescalation-request/csp-deescalation-request-relation-filter.input';
import { UserRelationFilter } from '../user/user-relation-filter.input';
import { Type } from 'class-transformer';

@InputType()
export class CspDeescalationRequestEventWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => [CspDeescalationRequestEventWhereInput], {nullable:true})
    AND?: Array<CspDeescalationRequestEventWhereInput>;

    @Field(() => [CspDeescalationRequestEventWhereInput], {nullable:true})
    OR?: Array<CspDeescalationRequestEventWhereInput>;

    @Field(() => [CspDeescalationRequestEventWhereInput], {nullable:true})
    NOT?: Array<CspDeescalationRequestEventWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    requestId?: StringFilter;

    @Field(() => EnumCspDeescalationStatusNullableFilter, {nullable:true})
    fromStatus?: EnumCspDeescalationStatusNullableFilter;

    @Field(() => EnumCspDeescalationStatusFilter, {nullable:true})
    toStatus?: EnumCspDeescalationStatusFilter;

    @Field(() => IntFilter, {nullable:true})
    actorUserId?: IntFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    occurredAt?: DateTimeFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    note?: StringNullableFilter;

    @Field(() => CspDeescalationRequestRelationFilter, {nullable:true})
    request?: CspDeescalationRequestRelationFilter;

    @Field(() => UserRelationFilter, {nullable:true})
    @Type(() => UserRelationFilter)
    actor?: UserRelationFilter;
}
