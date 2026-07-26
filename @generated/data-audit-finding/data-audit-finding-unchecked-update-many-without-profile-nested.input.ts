import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFindingCreateWithoutProfileInput } from './data-audit-finding-create-without-profile.input';
import { Type } from 'class-transformer';
import { DataAuditFindingCreateOrConnectWithoutProfileInput } from './data-audit-finding-create-or-connect-without-profile.input';
import { DataAuditFindingUpsertWithWhereUniqueWithoutProfileInput } from './data-audit-finding-upsert-with-where-unique-without-profile.input';
import { DataAuditFindingCreateManyProfileInputEnvelope } from './data-audit-finding-create-many-profile-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DataAuditFindingWhereUniqueInput } from './data-audit-finding-where-unique.input';
import { DataAuditFindingUpdateWithWhereUniqueWithoutProfileInput } from './data-audit-finding-update-with-where-unique-without-profile.input';
import { DataAuditFindingUpdateManyWithWhereWithoutProfileInput } from './data-audit-finding-update-many-with-where-without-profile.input';
import { DataAuditFindingScalarWhereInput } from './data-audit-finding-scalar-where.input';

@InputType()
export class DataAuditFindingUncheckedUpdateManyWithoutProfileNestedInput {

    @Field(() => [DataAuditFindingCreateWithoutProfileInput], {nullable:true})
    @Type(() => DataAuditFindingCreateWithoutProfileInput)
    create?: Array<DataAuditFindingCreateWithoutProfileInput>;

    @Field(() => [DataAuditFindingCreateOrConnectWithoutProfileInput], {nullable:true})
    @Type(() => DataAuditFindingCreateOrConnectWithoutProfileInput)
    connectOrCreate?: Array<DataAuditFindingCreateOrConnectWithoutProfileInput>;

    @Field(() => [DataAuditFindingUpsertWithWhereUniqueWithoutProfileInput], {nullable:true})
    @Type(() => DataAuditFindingUpsertWithWhereUniqueWithoutProfileInput)
    upsert?: Array<DataAuditFindingUpsertWithWhereUniqueWithoutProfileInput>;

    @Field(() => DataAuditFindingCreateManyProfileInputEnvelope, {nullable:true})
    @Type(() => DataAuditFindingCreateManyProfileInputEnvelope)
    createMany?: DataAuditFindingCreateManyProfileInputEnvelope;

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

    @Field(() => [DataAuditFindingUpdateWithWhereUniqueWithoutProfileInput], {nullable:true})
    @Type(() => DataAuditFindingUpdateWithWhereUniqueWithoutProfileInput)
    update?: Array<DataAuditFindingUpdateWithWhereUniqueWithoutProfileInput>;

    @Field(() => [DataAuditFindingUpdateManyWithWhereWithoutProfileInput], {nullable:true})
    @Type(() => DataAuditFindingUpdateManyWithWhereWithoutProfileInput)
    updateMany?: Array<DataAuditFindingUpdateManyWithWhereWithoutProfileInput>;

    @Field(() => [DataAuditFindingScalarWhereInput], {nullable:true})
    @Type(() => DataAuditFindingScalarWhereInput)
    deleteMany?: Array<DataAuditFindingScalarWhereInput>;
}
