import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditRunCreateWithoutSchemaFieldsInput } from './data-audit-run-create-without-schema-fields.input';
import { Type } from 'class-transformer';
import { DataAuditRunCreateOrConnectWithoutSchemaFieldsInput } from './data-audit-run-create-or-connect-without-schema-fields.input';
import { Prisma } from '@prisma/client';
import { DataAuditRunWhereUniqueInput } from './data-audit-run-where-unique.input';

@InputType()
export class DataAuditRunCreateNestedOneWithoutSchemaFieldsInput {

    @Field(() => DataAuditRunCreateWithoutSchemaFieldsInput, {nullable:true})
    @Type(() => DataAuditRunCreateWithoutSchemaFieldsInput)
    create?: DataAuditRunCreateWithoutSchemaFieldsInput;

    @Field(() => DataAuditRunCreateOrConnectWithoutSchemaFieldsInput, {nullable:true})
    @Type(() => DataAuditRunCreateOrConnectWithoutSchemaFieldsInput)
    connectOrCreate?: DataAuditRunCreateOrConnectWithoutSchemaFieldsInput;

    @Field(() => DataAuditRunWhereUniqueInput, {nullable:true})
    @Type(() => DataAuditRunWhereUniqueInput)
    connect?: Prisma.AtLeast<DataAuditRunWhereUniqueInput, 'id'>;
}
