import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditShareCreateWithoutAuditRunInput } from './data-audit-share-create-without-audit-run.input';
import { Type } from 'class-transformer';
import { DataAuditShareCreateOrConnectWithoutAuditRunInput } from './data-audit-share-create-or-connect-without-audit-run.input';
import { DataAuditShareCreateManyAuditRunInputEnvelope } from './data-audit-share-create-many-audit-run-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DataAuditShareWhereUniqueInput } from './data-audit-share-where-unique.input';

@InputType()
export class DataAuditShareUncheckedCreateNestedManyWithoutAuditRunInput {

    @Field(() => [DataAuditShareCreateWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditShareCreateWithoutAuditRunInput)
    create?: Array<DataAuditShareCreateWithoutAuditRunInput>;

    @Field(() => [DataAuditShareCreateOrConnectWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditShareCreateOrConnectWithoutAuditRunInput)
    connectOrCreate?: Array<DataAuditShareCreateOrConnectWithoutAuditRunInput>;

    @Field(() => DataAuditShareCreateManyAuditRunInputEnvelope, {nullable:true})
    @Type(() => DataAuditShareCreateManyAuditRunInputEnvelope)
    createMany?: DataAuditShareCreateManyAuditRunInputEnvelope;

    @Field(() => [DataAuditShareWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditShareWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DataAuditShareWhereUniqueInput, 'id' | 'token'>>;
}
