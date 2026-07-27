import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditRunCreateWithoutSharesInput } from './data-audit-run-create-without-shares.input';
import { Type } from 'class-transformer';
import { DataAuditRunCreateOrConnectWithoutSharesInput } from './data-audit-run-create-or-connect-without-shares.input';
import { DataAuditRunUpsertWithoutSharesInput } from './data-audit-run-upsert-without-shares.input';
import { Prisma } from '@prisma/client';
import { DataAuditRunWhereUniqueInput } from './data-audit-run-where-unique.input';
import { DataAuditRunUpdateToOneWithWhereWithoutSharesInput } from './data-audit-run-update-to-one-with-where-without-shares.input';

@InputType()
export class DataAuditRunUpdateOneRequiredWithoutSharesNestedInput {

    @Field(() => DataAuditRunCreateWithoutSharesInput, {nullable:true})
    @Type(() => DataAuditRunCreateWithoutSharesInput)
    create?: DataAuditRunCreateWithoutSharesInput;

    @Field(() => DataAuditRunCreateOrConnectWithoutSharesInput, {nullable:true})
    @Type(() => DataAuditRunCreateOrConnectWithoutSharesInput)
    connectOrCreate?: DataAuditRunCreateOrConnectWithoutSharesInput;

    @Field(() => DataAuditRunUpsertWithoutSharesInput, {nullable:true})
    @Type(() => DataAuditRunUpsertWithoutSharesInput)
    upsert?: DataAuditRunUpsertWithoutSharesInput;

    @Field(() => DataAuditRunWhereUniqueInput, {nullable:true})
    @Type(() => DataAuditRunWhereUniqueInput)
    connect?: Prisma.AtLeast<DataAuditRunWhereUniqueInput, 'id'>;

    @Field(() => DataAuditRunUpdateToOneWithWhereWithoutSharesInput, {nullable:true})
    @Type(() => DataAuditRunUpdateToOneWithWhereWithoutSharesInput)
    update?: DataAuditRunUpdateToOneWithWhereWithoutSharesInput;
}
