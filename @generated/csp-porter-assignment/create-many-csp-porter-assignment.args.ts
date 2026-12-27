import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterAssignmentCreateManyInput } from './csp-porter-assignment-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspPorterAssignmentArgs {

    @Field(() => [CspPorterAssignmentCreateManyInput], {nullable:false})
    @Type(() => CspPorterAssignmentCreateManyInput)
    data!: Array<CspPorterAssignmentCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
