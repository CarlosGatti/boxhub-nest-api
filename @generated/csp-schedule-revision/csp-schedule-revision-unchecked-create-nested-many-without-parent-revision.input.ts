import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateWithoutParentRevisionInput } from './csp-schedule-revision-create-without-parent-revision.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateOrConnectWithoutParentRevisionInput } from './csp-schedule-revision-create-or-connect-without-parent-revision.input';
import { CspScheduleRevisionCreateManyParentRevisionInputEnvelope } from './csp-schedule-revision-create-many-parent-revision-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';

@InputType()
export class CspScheduleRevisionUncheckedCreateNestedManyWithoutParentRevisionInput {

    @Field(() => [CspScheduleRevisionCreateWithoutParentRevisionInput], {nullable:true})
    @Type(() => CspScheduleRevisionCreateWithoutParentRevisionInput)
    create?: Array<CspScheduleRevisionCreateWithoutParentRevisionInput>;

    @Field(() => [CspScheduleRevisionCreateOrConnectWithoutParentRevisionInput], {nullable:true})
    @Type(() => CspScheduleRevisionCreateOrConnectWithoutParentRevisionInput)
    connectOrCreate?: Array<CspScheduleRevisionCreateOrConnectWithoutParentRevisionInput>;

    @Field(() => CspScheduleRevisionCreateManyParentRevisionInputEnvelope, {nullable:true})
    @Type(() => CspScheduleRevisionCreateManyParentRevisionInputEnvelope)
    createMany?: CspScheduleRevisionCreateManyParentRevisionInputEnvelope;

    @Field(() => [CspScheduleRevisionWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>>;
}
