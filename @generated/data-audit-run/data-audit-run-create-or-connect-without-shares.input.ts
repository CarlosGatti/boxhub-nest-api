import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditRunWhereUniqueInput } from './data-audit-run-where-unique.input';
import { Type } from 'class-transformer';
import { DataAuditRunCreateWithoutSharesInput } from './data-audit-run-create-without-shares.input';

@InputType()
export class DataAuditRunCreateOrConnectWithoutSharesInput {

    @Field(() => DataAuditRunWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditRunWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditRunWhereUniqueInput, 'id'>;

    @Field(() => DataAuditRunCreateWithoutSharesInput, {nullable:false})
    @Type(() => DataAuditRunCreateWithoutSharesInput)
    create!: DataAuditRunCreateWithoutSharesInput;
}
