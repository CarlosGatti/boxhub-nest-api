import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditFindingWhereUniqueInput } from './data-audit-finding-where-unique.input';
import { Type } from 'class-transformer';
import { DataAuditFindingCreateWithoutProfileInput } from './data-audit-finding-create-without-profile.input';

@InputType()
export class DataAuditFindingCreateOrConnectWithoutProfileInput {

    @Field(() => DataAuditFindingWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditFindingWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditFindingWhereUniqueInput, 'id'>;

    @Field(() => DataAuditFindingCreateWithoutProfileInput, {nullable:false})
    @Type(() => DataAuditFindingCreateWithoutProfileInput)
    create!: DataAuditFindingCreateWithoutProfileInput;
}
