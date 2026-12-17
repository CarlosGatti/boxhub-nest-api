import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateWithoutParentRevisionInput } from './csp-schedule-revision-create-without-parent-revision.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateOrConnectWithoutParentRevisionInput } from './csp-schedule-revision-create-or-connect-without-parent-revision.input';
import { CspScheduleRevisionUpsertWithWhereUniqueWithoutParentRevisionInput } from './csp-schedule-revision-upsert-with-where-unique-without-parent-revision.input';
import { CspScheduleRevisionCreateManyParentRevisionInputEnvelope } from './csp-schedule-revision-create-many-parent-revision-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';
import { CspScheduleRevisionUpdateWithWhereUniqueWithoutParentRevisionInput } from './csp-schedule-revision-update-with-where-unique-without-parent-revision.input';
import { CspScheduleRevisionUpdateManyWithWhereWithoutParentRevisionInput } from './csp-schedule-revision-update-many-with-where-without-parent-revision.input';
import { CspScheduleRevisionScalarWhereInput } from './csp-schedule-revision-scalar-where.input';

@InputType()
export class CspScheduleRevisionUncheckedUpdateManyWithoutParentRevisionNestedInput {

    @Field(() => [CspScheduleRevisionCreateWithoutParentRevisionInput], {nullable:true})
    @Type(() => CspScheduleRevisionCreateWithoutParentRevisionInput)
    create?: Array<CspScheduleRevisionCreateWithoutParentRevisionInput>;

    @Field(() => [CspScheduleRevisionCreateOrConnectWithoutParentRevisionInput], {nullable:true})
    @Type(() => CspScheduleRevisionCreateOrConnectWithoutParentRevisionInput)
    connectOrCreate?: Array<CspScheduleRevisionCreateOrConnectWithoutParentRevisionInput>;

    @Field(() => [CspScheduleRevisionUpsertWithWhereUniqueWithoutParentRevisionInput], {nullable:true})
    @Type(() => CspScheduleRevisionUpsertWithWhereUniqueWithoutParentRevisionInput)
    upsert?: Array<CspScheduleRevisionUpsertWithWhereUniqueWithoutParentRevisionInput>;

    @Field(() => CspScheduleRevisionCreateManyParentRevisionInputEnvelope, {nullable:true})
    @Type(() => CspScheduleRevisionCreateManyParentRevisionInputEnvelope)
    createMany?: CspScheduleRevisionCreateManyParentRevisionInputEnvelope;

    @Field(() => [CspScheduleRevisionWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>>;

    @Field(() => [CspScheduleRevisionWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>>;

    @Field(() => [CspScheduleRevisionWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>>;

    @Field(() => [CspScheduleRevisionWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>>;

    @Field(() => [CspScheduleRevisionUpdateWithWhereUniqueWithoutParentRevisionInput], {nullable:true})
    @Type(() => CspScheduleRevisionUpdateWithWhereUniqueWithoutParentRevisionInput)
    update?: Array<CspScheduleRevisionUpdateWithWhereUniqueWithoutParentRevisionInput>;

    @Field(() => [CspScheduleRevisionUpdateManyWithWhereWithoutParentRevisionInput], {nullable:true})
    @Type(() => CspScheduleRevisionUpdateManyWithWhereWithoutParentRevisionInput)
    updateMany?: Array<CspScheduleRevisionUpdateManyWithWhereWithoutParentRevisionInput>;

    @Field(() => [CspScheduleRevisionScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleRevisionScalarWhereInput)
    deleteMany?: Array<CspScheduleRevisionScalarWhereInput>;
}
