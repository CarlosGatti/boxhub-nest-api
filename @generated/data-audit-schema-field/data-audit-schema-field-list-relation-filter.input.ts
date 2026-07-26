import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditSchemaFieldWhereInput } from './data-audit-schema-field-where.input';

@InputType()
export class DataAuditSchemaFieldListRelationFilter {

    @Field(() => DataAuditSchemaFieldWhereInput, {nullable:true})
    every?: DataAuditSchemaFieldWhereInput;

    @Field(() => DataAuditSchemaFieldWhereInput, {nullable:true})
    some?: DataAuditSchemaFieldWhereInput;

    @Field(() => DataAuditSchemaFieldWhereInput, {nullable:true})
    none?: DataAuditSchemaFieldWhereInput;
}
