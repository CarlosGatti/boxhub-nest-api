import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditProfileWhereInput } from './data-audit-profile-where.input';

@InputType()
export class DataAuditProfileListRelationFilter {

    @Field(() => DataAuditProfileWhereInput, {nullable:true})
    every?: DataAuditProfileWhereInput;

    @Field(() => DataAuditProfileWhereInput, {nullable:true})
    some?: DataAuditProfileWhereInput;

    @Field(() => DataAuditProfileWhereInput, {nullable:true})
    none?: DataAuditProfileWhereInput;
}
