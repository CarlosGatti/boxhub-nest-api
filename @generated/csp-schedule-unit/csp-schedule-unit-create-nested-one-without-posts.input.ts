import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitCreateWithoutPostsInput } from './csp-schedule-unit-create-without-posts.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateOrConnectWithoutPostsInput } from './csp-schedule-unit-create-or-connect-without-posts.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';

@InputType()
export class CspScheduleUnitCreateNestedOneWithoutPostsInput {

    @Field(() => CspScheduleUnitCreateWithoutPostsInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateWithoutPostsInput)
    create?: CspScheduleUnitCreateWithoutPostsInput;

    @Field(() => CspScheduleUnitCreateOrConnectWithoutPostsInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateOrConnectWithoutPostsInput)
    connectOrCreate?: CspScheduleUnitCreateOrConnectWithoutPostsInput;

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;
}
