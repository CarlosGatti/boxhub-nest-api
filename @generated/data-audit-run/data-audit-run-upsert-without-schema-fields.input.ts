import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditRunUpdateWithoutSchemaFieldsInput } from './data-audit-run-update-without-schema-fields.input';
import { Type } from 'class-transformer';
import { DataAuditRunCreateWithoutSchemaFieldsInput } from './data-audit-run-create-without-schema-fields.input';
import { DataAuditRunWhereInput } from './data-audit-run-where.input';

@InputType()
export class DataAuditRunUpsertWithoutSchemaFieldsInput {

    @Field(() => DataAuditRunUpdateWithoutSchemaFieldsInput, {nullable:false})
    @Type(() => DataAuditRunUpdateWithoutSchemaFieldsInput)
    update!: DataAuditRunUpdateWithoutSchemaFieldsInput;

    @Field(() => DataAuditRunCreateWithoutSchemaFieldsInput, {nullable:false})
    @Type(() => DataAuditRunCreateWithoutSchemaFieldsInput)
    create!: DataAuditRunCreateWithoutSchemaFieldsInput;

    @Field(() => DataAuditRunWhereInput, {nullable:true})
    @Type(() => DataAuditRunWhereInput)
    where?: DataAuditRunWhereInput;
}
