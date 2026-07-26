import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFindingCreateWithoutAuditRunInput } from './data-audit-finding-create-without-audit-run.input';
import { Type } from 'class-transformer';
import { DataAuditFindingCreateOrConnectWithoutAuditRunInput } from './data-audit-finding-create-or-connect-without-audit-run.input';
import { DataAuditFindingUpsertWithWhereUniqueWithoutAuditRunInput } from './data-audit-finding-upsert-with-where-unique-without-audit-run.input';
import { DataAuditFindingCreateManyAuditRunInputEnvelope } from './data-audit-finding-create-many-audit-run-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DataAuditFindingWhereUniqueInput } from './data-audit-finding-where-unique.input';
import { DataAuditFindingUpdateWithWhereUniqueWithoutAuditRunInput } from './data-audit-finding-update-with-where-unique-without-audit-run.input';
import { DataAuditFindingUpdateManyWithWhereWithoutAuditRunInput } from './data-audit-finding-update-many-with-where-without-audit-run.input';
import { DataAuditFindingScalarWhereInput } from './data-audit-finding-scalar-where.input';

@InputType()
export class DataAuditFindingUncheckedUpdateManyWithoutAuditRunNestedInput {

    @Field(() => [DataAuditFindingCreateWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditFindingCreateWithoutAuditRunInput)
    create?: Array<DataAuditFindingCreateWithoutAuditRunInput>;

    @Field(() => [DataAuditFindingCreateOrConnectWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditFindingCreateOrConnectWithoutAuditRunInput)
    connectOrCreate?: Array<DataAuditFindingCreateOrConnectWithoutAuditRunInput>;

    @Field(() => [DataAuditFindingUpsertWithWhereUniqueWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditFindingUpsertWithWhereUniqueWithoutAuditRunInput)
    upsert?: Array<DataAuditFindingUpsertWithWhereUniqueWithoutAuditRunInput>;

    @Field(() => DataAuditFindingCreateManyAuditRunInputEnvelope, {nullable:true})
    @Type(() => DataAuditFindingCreateManyAuditRunInputEnvelope)
    createMany?: DataAuditFindingCreateManyAuditRunInputEnvelope;

    @Field(() => [DataAuditFindingWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditFindingWhereUniqueInput)
    set?: Array<Prisma.AtLeast<DataAuditFindingWhereUniqueInput, 'id'>>;

    @Field(() => [DataAuditFindingWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditFindingWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<DataAuditFindingWhereUniqueInput, 'id'>>;

    @Field(() => [DataAuditFindingWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditFindingWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<DataAuditFindingWhereUniqueInput, 'id'>>;

    @Field(() => [DataAuditFindingWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditFindingWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DataAuditFindingWhereUniqueInput, 'id'>>;

    @Field(() => [DataAuditFindingUpdateWithWhereUniqueWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditFindingUpdateWithWhereUniqueWithoutAuditRunInput)
    update?: Array<DataAuditFindingUpdateWithWhereUniqueWithoutAuditRunInput>;

    @Field(() => [DataAuditFindingUpdateManyWithWhereWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditFindingUpdateManyWithWhereWithoutAuditRunInput)
    updateMany?: Array<DataAuditFindingUpdateManyWithWhereWithoutAuditRunInput>;

    @Field(() => [DataAuditFindingScalarWhereInput], {nullable:true})
    @Type(() => DataAuditFindingScalarWhereInput)
    deleteMany?: Array<DataAuditFindingScalarWhereInput>;
}
