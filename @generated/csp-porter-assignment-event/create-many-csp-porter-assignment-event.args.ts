import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterAssignmentEventCreateManyInput } from './csp-porter-assignment-event-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspPorterAssignmentEventArgs {

    @Field(() => [CspPorterAssignmentEventCreateManyInput], {nullable:false})
    @Type(() => CspPorterAssignmentEventCreateManyInput)
    data!: Array<CspPorterAssignmentEventCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
