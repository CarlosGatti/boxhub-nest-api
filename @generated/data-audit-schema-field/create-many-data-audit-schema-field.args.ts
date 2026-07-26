import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditSchemaFieldCreateManyInput } from './data-audit-schema-field-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyDataAuditSchemaFieldArgs {

    @Field(() => [DataAuditSchemaFieldCreateManyInput], {nullable:false})
    @Type(() => DataAuditSchemaFieldCreateManyInput)
    data!: Array<DataAuditSchemaFieldCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
