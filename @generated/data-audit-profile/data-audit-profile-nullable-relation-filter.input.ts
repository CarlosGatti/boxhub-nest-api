import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditProfileWhereInput } from './data-audit-profile-where.input';

@InputType()
export class DataAuditProfileNullableRelationFilter {

    @Field(() => DataAuditProfileWhereInput, {nullable:true})
    is?: DataAuditProfileWhereInput;

    @Field(() => DataAuditProfileWhereInput, {nullable:true})
    isNot?: DataAuditProfileWhereInput;
}
