import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditRunWhereInput } from './data-audit-run-where.input';
import { Type } from 'class-transformer';
import { DataAuditRunUpdateWithoutSchemaFieldsInput } from './data-audit-run-update-without-schema-fields.input';

@InputType()
export class DataAuditRunUpdateToOneWithWhereWithoutSchemaFieldsInput {

    @Field(() => DataAuditRunWhereInput, {nullable:true})
    @Type(() => DataAuditRunWhereInput)
    where?: DataAuditRunWhereInput;

    @Field(() => DataAuditRunUpdateWithoutSchemaFieldsInput, {nullable:false})
    @Type(() => DataAuditRunUpdateWithoutSchemaFieldsInput)
    data!: DataAuditRunUpdateWithoutSchemaFieldsInput;
}
