import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditSchemaFieldCreateInput } from './data-audit-schema-field-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneDataAuditSchemaFieldArgs {

    @Field(() => DataAuditSchemaFieldCreateInput, {nullable:false})
    @Type(() => DataAuditSchemaFieldCreateInput)
    data!: DataAuditSchemaFieldCreateInput;
}
