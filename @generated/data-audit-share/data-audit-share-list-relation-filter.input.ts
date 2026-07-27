import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditShareWhereInput } from './data-audit-share-where.input';

@InputType()
export class DataAuditShareListRelationFilter {

    @Field(() => DataAuditShareWhereInput, {nullable:true})
    every?: DataAuditShareWhereInput;

    @Field(() => DataAuditShareWhereInput, {nullable:true})
    some?: DataAuditShareWhereInput;

    @Field(() => DataAuditShareWhereInput, {nullable:true})
    none?: DataAuditShareWhereInput;
}
