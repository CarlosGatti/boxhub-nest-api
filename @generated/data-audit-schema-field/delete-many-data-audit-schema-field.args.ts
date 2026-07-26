import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditSchemaFieldWhereInput } from './data-audit-schema-field-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyDataAuditSchemaFieldArgs {

    @Field(() => DataAuditSchemaFieldWhereInput, {nullable:true})
    @Type(() => DataAuditSchemaFieldWhereInput)
    where?: DataAuditSchemaFieldWhereInput;
}
