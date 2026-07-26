import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFindingWhereInput } from './data-audit-finding-where.input';

@InputType()
export class DataAuditFindingListRelationFilter {

    @Field(() => DataAuditFindingWhereInput, {nullable:true})
    every?: DataAuditFindingWhereInput;

    @Field(() => DataAuditFindingWhereInput, {nullable:true})
    some?: DataAuditFindingWhereInput;

    @Field(() => DataAuditFindingWhereInput, {nullable:true})
    none?: DataAuditFindingWhereInput;
}
