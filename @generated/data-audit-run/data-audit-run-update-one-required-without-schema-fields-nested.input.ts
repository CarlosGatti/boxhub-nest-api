import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditRunCreateWithoutSchemaFieldsInput } from './data-audit-run-create-without-schema-fields.input';
import { Type } from 'class-transformer';
import { DataAuditRunCreateOrConnectWithoutSchemaFieldsInput } from './data-audit-run-create-or-connect-without-schema-fields.input';
import { DataAuditRunUpsertWithoutSchemaFieldsInput } from './data-audit-run-upsert-without-schema-fields.input';
import { Prisma } from '@prisma/client';
import { DataAuditRunWhereUniqueInput } from './data-audit-run-where-unique.input';
import { DataAuditRunUpdateToOneWithWhereWithoutSchemaFieldsInput } from './data-audit-run-update-to-one-with-where-without-schema-fields.input';

@InputType()
export class DataAuditRunUpdateOneRequiredWithoutSchemaFieldsNestedInput {

    @Field(() => DataAuditRunCreateWithoutSchemaFieldsInput, {nullable:true})
    @Type(() => DataAuditRunCreateWithoutSchemaFieldsInput)
    create?: DataAuditRunCreateWithoutSchemaFieldsInput;

    @Field(() => DataAuditRunCreateOrConnectWithoutSchemaFieldsInput, {nullable:true})
    @Type(() => DataAuditRunCreateOrConnectWithoutSchemaFieldsInput)
    connectOrCreate?: DataAuditRunCreateOrConnectWithoutSchemaFieldsInput;

    @Field(() => DataAuditRunUpsertWithoutSchemaFieldsInput, {nullable:true})
    @Type(() => DataAuditRunUpsertWithoutSchemaFieldsInput)
    upsert?: DataAuditRunUpsertWithoutSchemaFieldsInput;

    @Field(() => DataAuditRunWhereUniqueInput, {nullable:true})
    @Type(() => DataAuditRunWhereUniqueInput)
    connect?: Prisma.AtLeast<DataAuditRunWhereUniqueInput, 'id'>;

    @Field(() => DataAuditRunUpdateToOneWithWhereWithoutSchemaFieldsInput, {nullable:true})
    @Type(() => DataAuditRunUpdateToOneWithWhereWithoutSchemaFieldsInput)
    update?: DataAuditRunUpdateToOneWithWhereWithoutSchemaFieldsInput;
}
