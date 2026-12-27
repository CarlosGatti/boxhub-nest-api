import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspShiftHandoffRequestHandoffIdRequestIdCompoundUniqueInput } from './csp-shift-handoff-request-handoff-id-request-id-compound-unique.input';
import { CspShiftHandoffRequestWhereInput } from './csp-shift-handoff-request-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { CspShiftHandoffRelationFilter } from '../csp-shift-handoff/csp-shift-handoff-relation-filter.input';
import { CspDeescalationRequestRelationFilter } from '../csp-deescalation-request/csp-deescalation-request-relation-filter.input';

@InputType()
export class CspShiftHandoffRequestWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspShiftHandoffRequestHandoffIdRequestIdCompoundUniqueInput, {nullable:true})
    handoffId_requestId?: CspShiftHandoffRequestHandoffIdRequestIdCompoundUniqueInput;

    @Field(() => [CspShiftHandoffRequestWhereInput], {nullable:true})
    AND?: Array<CspShiftHandoffRequestWhereInput>;

    @Field(() => [CspShiftHandoffRequestWhereInput], {nullable:true})
    OR?: Array<CspShiftHandoffRequestWhereInput>;

    @Field(() => [CspShiftHandoffRequestWhereInput], {nullable:true})
    NOT?: Array<CspShiftHandoffRequestWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    handoffId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    requestId?: StringFilter;

    @Field(() => CspShiftHandoffRelationFilter, {nullable:true})
    handoff?: CspShiftHandoffRelationFilter;

    @Field(() => CspDeescalationRequestRelationFilter, {nullable:true})
    request?: CspDeescalationRequestRelationFilter;
}
