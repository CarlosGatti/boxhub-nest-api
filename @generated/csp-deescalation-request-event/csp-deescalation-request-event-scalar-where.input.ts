import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumCspDeescalationStatusNullableFilter } from '../prisma/enum-csp-deescalation-status-nullable-filter.input';
import { EnumCspDeescalationStatusFilter } from '../prisma/enum-csp-deescalation-status-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';

@InputType()
export class CspDeescalationRequestEventScalarWhereInput {

    @Field(() => [CspDeescalationRequestEventScalarWhereInput], {nullable:true})
    AND?: Array<CspDeescalationRequestEventScalarWhereInput>;

    @Field(() => [CspDeescalationRequestEventScalarWhereInput], {nullable:true})
    OR?: Array<CspDeescalationRequestEventScalarWhereInput>;

    @Field(() => [CspDeescalationRequestEventScalarWhereInput], {nullable:true})
    NOT?: Array<CspDeescalationRequestEventScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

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
}
