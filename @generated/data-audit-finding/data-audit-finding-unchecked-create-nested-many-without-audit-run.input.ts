import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFindingCreateWithoutAuditRunInput } from './data-audit-finding-create-without-audit-run.input';
import { Type } from 'class-transformer';
import { DataAuditFindingCreateOrConnectWithoutAuditRunInput } from './data-audit-finding-create-or-connect-without-audit-run.input';
import { DataAuditFindingCreateManyAuditRunInputEnvelope } from './data-audit-finding-create-many-audit-run-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DataAuditFindingWhereUniqueInput } from './data-audit-finding-where-unique.input';

@InputType()
export class DataAuditFindingUncheckedCreateNestedManyWithoutAuditRunInput {

    @Field(() => [DataAuditFindingCreateWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditFindingCreateWithoutAuditRunInput)
    create?: Array<DataAuditFindingCreateWithoutAuditRunInput>;

    @Field(() => [DataAuditFindingCreateOrConnectWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditFindingCreateOrConnectWithoutAuditRunInput)
    connectOrCreate?: Array<DataAuditFindingCreateOrConnectWithoutAuditRunInput>;

    @Field(() => DataAuditFindingCreateManyAuditRunInputEnvelope, {nullable:true})
    @Type(() => DataAuditFindingCreateManyAuditRunInputEnvelope)
    createMany?: DataAuditFindingCreateManyAuditRunInputEnvelope;

    @Field(() => [DataAuditFindingWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditFindingWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DataAuditFindingWhereUniqueInput, 'id'>>;
}
